package services

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"os"
	"strconv"
	"strings"

	"github.com/google/uuid"
	"github.com/plutov/paypal/v4"
	"github.com/stripe/stripe-go/v76"
	"github.com/stripe/stripe-go/v76/paymentintent"
	"github.com/stripe/stripe-go/v76/webhook"
)

// PaymentProvider represents different payment methods
type PaymentProvider string

const (
	ProviderStripe PaymentProvider = "stripe"
	ProviderPayPal PaymentProvider = "paypal"
)

// PaymentIntent represents a payment intent for processing
type PaymentIntent struct {
	ID               string          `json:"id"`
	ClientSecret     string          `json:"client_secret,omitempty"`
	Amount           int64           `json:"amount"`
	Currency         string          `json:"currency"`
	Status           string          `json:"status"`
	Provider         PaymentProvider `json:"provider"`
	PaymentMethod    string          `json:"payment_method"`
	Description      string          `json:"description"`
	Metadata         map[string]string `json:"metadata,omitempty"`
}

// PaymentService handles payment processing for multiple providers
type PaymentService struct {
	stripeSecretKey     string
	stripeWebhookSecret string
	paypalClient        *paypal.Client
}

// NewPaymentService creates a new payment service instance
func NewPaymentService() (*PaymentService, error) {
	service := &PaymentService{}

	// Initialize Stripe
	service.stripeSecretKey = os.Getenv("STRIPE_SECRET_KEY")
	if service.stripeSecretKey != "" {
		stripe.Key = service.stripeSecretKey
		service.stripeWebhookSecret = os.Getenv("STRIPE_WEBHOOK_SECRET")
	}

	// Initialize PayPal
	paypalClientID := os.Getenv("PAYPAL_CLIENT_ID")
	paypalClientSecret := os.Getenv("PAYPAL_CLIENT_SECRET")
	paypalEnvironment := os.Getenv("PAYPAL_ENVIRONMENT")

	if paypalClientID != "" && paypalClientSecret != "" {
		var paypalEnv paypal.Environment
		if paypalEnvironment == "production" {
			paypalEnv = paypal.Production
		} else {
			paypalEnv = paypal.Sandbox
		}

		client, err := paypal.NewClient(paypalClientID, paypalClientSecret, paypalEnv)
		if err != nil {
			return nil, fmt.Errorf("failed to create PayPal client: %w", err)
		}
		service.paypalClient = client
	}

	return service, nil
}

// CreatePaymentIntent creates a payment intent for donation processing
func (ps *PaymentService) CreatePaymentIntent(amount int64, currency, description, paymentMethod string, metadata map[string]string) (*PaymentIntent, error) {
	switch strings.ToLower(paymentMethod) {
	case "card", "stripe":
		return ps.createStripePaymentIntent(amount, currency, description, metadata)
	case "paypal":
		return ps.createPayPalOrder(amount, currency, description, metadata)
	default:
		return nil, fmt.Errorf("unsupported payment method: %s", paymentMethod)
	}
}

// createStripePaymentIntent creates a Stripe payment intent
func (ps *PaymentService) createStripePaymentIntent(amount int64, currency, description string, metadata map[string]string) (*PaymentIntent, error) {
	if ps.stripeSecretKey == "" {
		return nil, fmt.Errorf("Stripe not configured")
	}

	params := &stripe.PaymentIntentParams{
		Amount:             stripe.Int64(amount),
		Currency:           stripe.String(strings.ToLower(currency)),
		Description:        stripe.String(description),
		PaymentMethodTypes: []*string{stripe.String("card")},
		Metadata:           metadata,
	}

	intent, err := paymentintent.New(params)
	if err != nil {
		return nil, fmt.Errorf("failed to create Stripe payment intent: %w", err)
	}

	return &PaymentIntent{
		ID:           intent.ID,
		ClientSecret: intent.ClientSecret,
		Amount:       intent.Amount,
		Currency:     string(intent.Currency),
		Status:       string(intent.Status),
		Provider:     ProviderStripe,
		PaymentMethod: "card",
		Description:  intent.Description,
		Metadata:     intent.Metadata,
	}, nil
}

// createPayPalOrder creates a PayPal order
func (ps *PaymentService) createPayPalOrder(amount int64, currency, description string, metadata map[string]string) (*PaymentIntent, error) {
	if ps.paypalClient == nil {
		return nil, fmt.Errorf("PayPal not configured")
	}

	// Convert amount from cents to dollars
	amountUSD := fmt.Sprintf("%.2f", float64(amount)/100)

	order, err := ps.paypalClient.CreateOrder(paypal.OrderIntentCapture, []paypal.PurchaseUnitRequest{
		{
			Amount: &paypal.PurchaseUnitAmount{
				Currency: paypal.Currency(currency),
				Value:    amountUSD,
			},
			Description: description,
		},
	}, nil, paypal.ApplicationContext{
		ReturnURL: "https://yourapp.com/payment/success",
		CancelURL: "https://yourapp.com/payment/cancel",
	})

	if err != nil {
		return nil, fmt.Errorf("failed to create PayPal order: %w", err)
	}

	// Extract approval URL
	var approvalURL string
	for _, link := range order.Links {
		if link.Rel == "approve" {
			approvalURL = link.HREF
			break
		}
	}

	return &PaymentIntent{
		ID:            order.ID,
		ClientSecret:  approvalURL, // PayPal uses approval URL as client secret equivalent
		Amount:        amount,
		Currency:      currency,
		Status:        string(order.Status),
		Provider:      ProviderPayPal,
		PaymentMethod: "paypal",
		Description:   description,
		Metadata:      metadata,
	}, nil
}

// ConfirmPaymentIntent confirms a payment intent (used in webhooks)
func (ps *PaymentService) ConfirmPaymentIntent(provider PaymentProvider, paymentID string) error {
	switch provider {
	case ProviderStripe:
		return ps.confirmStripePayment(paymentID)
	case ProviderPayPal:
		return ps.confirmPayPalPayment(paymentID)
	default:
		return fmt.Errorf("unsupported payment provider: %s", provider)
	}
}

// confirmStripePayment confirms a Stripe payment (typically done via webhook)
func (ps *PaymentService) confirmStripePayment(paymentIntentID string) error {
	// This would typically be handled by webhooks
	// For now, we'll just verify the payment intent exists
	_, err := paymentintent.Get(paymentIntentID, nil)
	return err
}

// confirmPayPalPayment confirms a PayPal payment
func (ps *PaymentService) confirmPayPalPayment(orderID string) error {
	_, err := ps.paypalClient.CaptureOrder(orderID, paypal.CaptureOrderRequest{})
	return err
}

// HandleStripeWebhook processes Stripe webhook events
func (ps *PaymentService) HandleStripeWebhook(payload []byte, signature string) (*stripe.Event, error) {
	if ps.stripeWebhookSecret == "" {
		return nil, fmt.Errorf("Stripe webhook secret not configured")
	}

	event, err := webhook.ConstructEvent(payload, signature, ps.stripeWebhookSecret)
	if err != nil {
		return nil, fmt.Errorf("failed to construct webhook event: %w", err)
	}

	return &event, nil
}

// GeneratePaymentReference generates a unique payment reference
func GeneratePaymentReference() (string, error) {
	bytes := make([]byte, 16)
	if _, err := rand.Read(bytes); err != nil {
		return "", err
	}
	return "pay_" + hex.EncodeToString(bytes), nil
}

// ParseAmountString converts amount string to cents
func ParseAmountString(amountStr string) (int64, error) {
	// Handle decimal amounts like "10.50"
	amount, err := strconv.ParseFloat(amountStr, 64)
	if err != nil {
		return 0, err
	}
	return int64(amount * 100), nil
}

// FormatAmount converts cents to dollar string
func FormatAmount(amountInCents int64) string {
	dollars := float64(amountInCents) / 100
	return fmt.Sprintf("%.2f", dollars)
}
