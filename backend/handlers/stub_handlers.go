package handlers

import (
	"crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
	"github.com/your-username/affiliate-donor/config"
	"github.com/your-username/affiliate-donor/models"
	"github.com/your-username/affiliate-donor/services"
	"golang.org/x/crypto/bcrypt"
)

// Input struct for user registration
type RegisterInput struct {
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

// Input struct for user login
type LoginInput struct {
	Email    string `json:"email" binding:"required"`
	Password string `json:"password" binding:"required"`
}

// Input struct for donation creation
type CreateDonationInput struct {
	Amount         float64 `json:"amount" binding:"required"` // Amount in dollars
	DonorName      string  `json:"donor_name" binding:"required"`
	DonorEmail     string  `json:"donor_email" binding:"required"`
	AffiliateCode  string  `json:"affiliate_code,omitempty"` // Optional affiliate tracking code
}

// JWT claims structure
type JWTClaims struct {
	UserID string `json:"user_id"`
	Email  string `json:"email"`
	Role   string `json:"role"`
	jwt.RegisteredClaims
}

// Generate JWT token for authenticated user
func generateToken(user *models.User) (string, error) {
	jwtSecret := os.Getenv("JWT_SECRET")
	if jwtSecret == "" {
		return "", jwt.ErrSignatureInvalid
	}

	claims := JWTClaims{
		UserID: user.ID.String(),
		Email:  user.Email,
		Role:   user.Role,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(24 * time.Hour)), // 24 hours
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			NotBefore: jwt.NewNumericDate(time.Now()),
			Issuer:    "affiliate-donor-api",
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(jwtSecret))
}

// Generate a unique payment gateway ID
func generatePaymentGatewayID() (string, error) {
	bytes := make([]byte, 16)
	if _, err := rand.Read(bytes); err != nil {
		return "", err
	}
	return "pg_" + hex.EncodeToString(bytes), nil
}

func HandleUserLogin(c *gin.Context) {
	var input LoginInput

	// 1. Parse the login request
	if err := c.BindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request format"})
		return
	}

	// 2. Validate email format
	emailRegex := regexp.MustCompile(`^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$`)
	if !emailRegex.MatchString(input.Email) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid email format"})
		return
	}

	// Trim whitespace and convert email to lowercase
	input.Email = strings.TrimSpace(strings.ToLower(input.Email))

	// 3. Find the user by email
	var user models.User
	result := config.DB.Where("email = ?", input.Email).First(&user)
	if result.Error != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
		return
	}

	// 4. Verify the password
	err := bcrypt.CompareHashAndPassword([]byte(user.PasswordHash), []byte(input.Password))
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid email or password"})
		return
	}

	// 5. Generate JWT token
	token, err := generateToken(&user)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate authentication token"})
		return
	}

	// 6. Return success response with token and user info
	c.JSON(http.StatusOK, gin.H{
		"message": "Login successful",
		"token":   token,
		"user": gin.H{
			"id":    user.ID,
			"email": user.Email,
			"role":  user.Role,
		},
	})
}

// Auth handlers
func HandleUserRegister(c *gin.Context) {
	var input RegisterInput

	// 1. Get the Request Data
	if err := c.BindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request format"})
		return
	}

	// 2. Validate the Input
	// Check email format
	emailRegex := regexp.MustCompile(`^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$`)
	if !emailRegex.MatchString(input.Email) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid email format"})
		return
	}

	// Check password length
	if len(input.Password) < 8 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Password must be at least 8 characters long"})
		return
	}

	// Trim whitespace and convert email to lowercase
	input.Email = strings.TrimSpace(strings.ToLower(input.Email))

	// 3. Hash the Password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(input.Password), bcrypt.DefaultCost)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to process password"})
		return
	}

	// 4. Create the User in the Database
	user := models.User{
		Email:        input.Email,
		PasswordHash: string(hashedPassword),
		Role:         "donor", // Default role
	}

	result := config.DB.Create(&user)
	if result.Error != nil {
		// 5. Handle Errors
		// Check for unique constraint violation (duplicate email)
		if strings.Contains(result.Error.Error(), "duplicate key value") ||
		   strings.Contains(result.Error.Error(), "UNIQUE constraint failed") {
			c.JSON(http.StatusConflict, gin.H{"error": "Email already registered"})
			return
		}

		// Generic database error
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create user"})
		return
	}

	// 5. Send Success Response
	c.JSON(http.StatusCreated, gin.H{
		"message": "User created successfully",
		"user": gin.H{
			"id":    user.ID,
			"email": user.Email,
			"role":  user.Role,
		},
	})
}

func HandleGetMe(c *gin.Context) {
	// Get user from context (set by AuthRequired middleware)
	user, exists := c.Get("user")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found in context"})
		return
	}

	userModel, ok := user.(models.User)
	if !ok {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid user data"})
		return
	}

	// Return user information (exclude password hash)
	c.JSON(http.StatusOK, gin.H{
		"user": gin.H{
			"id":    userModel.ID,
			"email": userModel.Email,
			"role":  userModel.Role,
		},
	})
}

// Donation handlers
func HandleCreateDonation(c *gin.Context) {
	var input CreateDonationInput

	// 1. Parse the donation request
	if err := c.BindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request format"})
		return
	}

	// 2. Validate input
	// Check donor email format
	emailRegex := regexp.MustCompile(`^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$`)
	if !emailRegex.MatchString(input.DonorEmail) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid donor email format"})
		return
	}

	// Check amount (must be positive and reasonable)
	if input.Amount <= 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Donation amount must be greater than 0"})
		return
	}
	if input.Amount > 10000 { // $10,000 limit for now
		c.JSON(http.StatusBadRequest, gin.H{"error": "Donation amount exceeds maximum limit"})
		return
	}

	// Trim whitespace and convert email to lowercase
	input.DonorEmail = strings.TrimSpace(strings.ToLower(input.DonorEmail))
	input.DonorName = strings.TrimSpace(input.DonorName)

	// 3. Convert amount to cents (for storage)
	amountInCents := int64(input.Amount * 100)

	// 4. Check affiliate code if provided
	var affiliateUserID *string
	if input.AffiliateCode != "" {
		var affiliateProfile models.AffiliateProfile
		result := config.DB.Where("tracking_code = ? AND status = ?", input.AffiliateCode, "active").First(&affiliateProfile)
		if result.Error != nil {
			// Affiliate code not found or not active, continue without affiliate
			affiliateUserID = nil
		} else {
			userIDStr := affiliateProfile.UserID.String()
			affiliateUserID = &userIDStr
		}
	}

	// 6. Generate payment gateway ID and create payment intent
	paymentGatewayID, err := services.GeneratePaymentReference()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate payment reference"})
		return
	}

	// Create donation record with pending status
	donation := models.Donation{
		DonorName:        input.DonorName,
		DonorEmail:       input.DonorEmail,
		Amount:           amountInCents,
		Status:           "pending", // Start as pending, will be confirmed via webhook
		PaymentGatewayID: paymentGatewayID,
	}

	result := config.DB.Create(&donation)
	if result.Error != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create donation record"})
		return
	}

	// 7. Create payment intent with payment service
	paymentService, err := services.NewPaymentService()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Payment service unavailable"})
		return
	}

	// Determine payment method from request or default to card
	paymentMethod := c.DefaultQuery("payment_method", "card")

	metadata := map[string]string{
		"donation_id": donation.ID.String(),
		"affiliate_code": input.AffiliateCode,
		"donor_email": input.DonorEmail,
	}

	paymentIntent, err := paymentService.CreatePaymentIntent(
		amountInCents,
		"usd",
		fmt.Sprintf("Donation from %s", input.DonorName),
		paymentMethod,
		metadata,
	)

	if err != nil {
		// Update donation status to failed
		config.DB.Model(&donation).Update("status", "failed")
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create payment intent"})
		return
	}

	// 8. Create referral record if affiliate code was valid (but don't mark as paid yet)
	var referral *models.Referral
	if affiliateUserID != nil {
		// Calculate commission (10% of donation amount)
		commissionAmount := int64(float64(amountInCents) * 0.10)

		referral = &models.Referral{
			DonationID:      donation.ID,
			AffiliateUserID: parseUUID(*affiliateUserID),
			CommissionAmount: commissionAmount,
			Status:          "pending", // Will be updated to unpaid when donation is confirmed
			PayoutDueDate:   time.Now().Add(30 * 24 * time.Hour), // 30 days from now
		}

		if err := config.DB.Create(referral).Error; err != nil {
			// Log error but continue - referral can be created later if needed
		}
	}

	// 9. Return payment intent for frontend processing
	response := gin.H{
		"message": "Payment intent created successfully",
		"donation": gin.H{
			"id":               donation.ID,
			"donor_name":       donation.DonorName,
			"donor_email":      donation.DonorEmail,
			"amount":           float64(donation.Amount) / 100,
			"status":           donation.Status,
			"payment_gateway_id": donation.PaymentGatewayID,
			"created_at":       donation.CreatedAt,
		},
		"payment_intent": paymentIntent,
	}

	if referral != nil {
		response["referral"] = gin.H{
			"id":               referral.ID,
			"commission_amount": float64(referral.CommissionAmount) / 100,
			"status":           referral.Status,
			"payout_due_date":  referral.PayoutDueDate,
		}
	}

	c.JSON(http.StatusCreated, response)
}

// Helper function to parse UUID string
func parseUUID(uuidStr string) uuid.UUID {
	parsedUUID, err := uuid.Parse(uuidStr)
	if err != nil {
		// In production, you'd want to handle this error properly
		// For now, return a nil UUID which will cause database constraint errors
		return uuid.Nil
	}
	return parsedUUID
}

// Affiliate handlers

func HandleAffiliateRegister(c *gin.Context) {
	// Get authenticated user from context
	user, exists := c.Get("user")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found in context"})
		return
	}

	userClaims := user.(*JWTClaims)

	// Input struct for affiliate registration
	var input struct {
		PayoutMethod string            `json:"payout_method" binding:"required"` // "paypal", "bank", "crypto"
		PayoutDetails map[string]string `json:"payout_details" binding:"required"` // {"email": "..."} for paypal, etc.
	}

	// Parse the request
	if err := c.BindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request format"})
		return
	}

	// Validate payout method
	validMethods := map[string]bool{
		"paypal": true,
		"bank":   true,
		"crypto": true,
	}
	if !validMethods[input.PayoutMethod] {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payout method. Must be: paypal, bank, or crypto"})
		return
	}

	// Validate payout details based on method
	if err := validatePayoutDetails(input.PayoutMethod, input.PayoutDetails); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Check if user is already an affiliate
	var existingAffiliate models.AffiliateProfile
	result := config.DB.Where("user_id = ?", parseUUID(userClaims.UserID)).First(&existingAffiliate)
	if result.Error == nil {
		c.JSON(http.StatusConflict, gin.H{"error": "User is already registered as an affiliate"})
		return
	}

	// Generate unique tracking code
	trackingCode, err := generateAffiliateTrackingCode()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to generate tracking code"})
		return
	}

	// Start transaction for affiliate registration
	tx := config.DB.Begin()
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	// Create affiliate profile
	affiliateProfile := models.AffiliateProfile{
		UserID:       parseUUID(userClaims.UserID),
		TrackingCode: trackingCode,
		Status:       "active", // Affiliates start as active
	}

	// Convert payout details to JSON string
	if input.PayoutDetails != nil {
		// Simple JSON encoding - in production you'd use proper JSON marshaling
		detailsStr := ""
		for k, v := range input.PayoutDetails {
			if detailsStr != "" {
				detailsStr += ","
			}
			detailsStr += fmt.Sprintf(`"%s":"%s"`, k, v)
		}
		affiliateProfile.PayoutDetails = "{" + detailsStr + "}"
	}

	if err := tx.Create(&affiliateProfile).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to create affiliate profile"})
		return
	}

	// Update user role to affiliate if not already
	var userRecord models.User
	if err := tx.Where("id = ?", parseUUID(userClaims.UserID)).First(&userRecord).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to find user record"})
		return
	}

	// Set role to "affiliate" if user was just "user"
	if userRecord.Role == "user" {
		userRecord.Role = "affiliate"
		if err := tx.Save(&userRecord).Error; err != nil {
			tx.Rollback()
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update user role"})
			return
		}
	}

	// Commit transaction
	if err := tx.Commit().Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to commit affiliate registration"})
		return
	}

	// Return success response
	c.JSON(http.StatusCreated, gin.H{
		"message": "Affiliate registration successful",
		"affiliate_profile": gin.H{
			"user_id":       affiliateProfile.UserID,
			"tracking_code": affiliateProfile.TrackingCode,
			"status":        affiliateProfile.Status,
			"payout_details": affiliateProfile.PayoutDetails,
		},
		"user": gin.H{
			"id":    userRecord.ID,
			"email": userRecord.Email,
			"role":  userRecord.Role,
		},
	})
}

// Helper function to validate payout details
func validatePayoutDetails(method string, details map[string]string) error {
	switch method {
	case "paypal":
		if details["email"] == "" {
			return fmt.Errorf("PayPal payout requires email address")
		}
		// Basic email validation
		if !strings.Contains(details["email"], "@") {
			return fmt.Errorf("Invalid email format for PayPal payout")
		}
	case "bank":
		required := []string{"account_holder_name", "account_number", "routing_number", "bank_name"}
		for _, field := range required {
			if details[field] == "" {
				return fmt.Errorf("Bank payout requires %s", field)
			}
		}
	case "crypto":
		if details["wallet_address"] == "" {
			return fmt.Errorf("Crypto payout requires wallet_address")
		}
		if details["currency"] == "" {
			return fmt.Errorf("Crypto payout requires currency (btc, eth, etc.)")
		}
		validCurrencies := map[string]bool{
			"btc": true, "eth": true, "usdc": true, "usdt": true,
		}
		if !validCurrencies[strings.ToLower(details["currency"])] {
			return fmt.Errorf("Unsupported cryptocurrency. Supported: btc, eth, usdc, usdt")
		}
	default:
		return fmt.Errorf("Unknown payout method")
	}
	return nil
}

// Helper function to generate unique affiliate tracking code
func generateAffiliateTrackingCode() (string, error) {
	for attempts := 0; attempts < 10; attempts++ {
		// Generate AFF + 6 random uppercase letters/numbers
		bytes := make([]byte, 6)
		if _, err := rand.Read(bytes); err != nil {
			return "", err
		}

		var code strings.Builder
		code.WriteString("AFF")
		for _, b := range bytes {
			// Convert to uppercase alphanumeric
			char := string(rune('A' + (b % 26)))
			code.WriteString(char)
		}

		trackingCode := code.String()

		// Check if code already exists
		var existing models.AffiliateProfile
		if err := config.DB.Where("tracking_code = ?", trackingCode).First(&existing).Error; err != nil {
			// Code doesn't exist, it's unique
			return trackingCode, nil
		}
		// Code exists, try again
	}

	return "", fmt.Errorf("Failed to generate unique tracking code after 10 attempts")
}

// Webhook handlers for payment confirmations

// HandleStripeWebhook processes Stripe webhook events
func HandleStripeWebhook(c *gin.Context) {
	payload, err := c.GetRawData()
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Failed to read request body"})
		return
	}

	// Get Stripe signature from headers
	signature := c.GetHeader("Stripe-Signature")
	if signature == "" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Missing Stripe signature"})
		return
	}

	// Initialize payment service
	paymentService, err := services.NewPaymentService()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Payment service unavailable"})
		return
	}

	// Verify and construct webhook event
	event, err := paymentService.HandleStripeWebhook(payload, signature)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid webhook signature"})
		return
	}

	// Process the event
	switch event.Type {
	case "payment_intent.succeeded":
		paymentIntent := event.Data.Object.(*stripe.PaymentIntent)
		err = processSuccessfulPayment(paymentIntent.ID, services.ProviderStripe, paymentIntent.Metadata)
	case "payment_intent.payment_failed":
		paymentIntent := event.Data.Object.(*stripe.PaymentIntent)
		err = processFailedPayment(paymentIntent.ID, services.ProviderStripe)
	default:
		// Ignore other event types
		c.JSON(http.StatusOK, gin.H{"status": "ignored"})
		return
	}

	if err != nil {
		// Log error but return 200 to Stripe to avoid retries
		c.JSON(http.StatusOK, gin.H{"error": "Failed to process payment", "details": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "processed"})
}

// HandlePayPalWebhook processes PayPal webhook events
func HandlePayPalWebhook(c *gin.Context) {
	// PayPal webhook implementation - simplified for now
	// In production, you'd properly parse PayPal webhook events
	var payload map[string]interface{}
	if err := c.BindJSON(&payload); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid webhook payload"})
		return
	}

	// Extract relevant data from webhook
	// This is a placeholder - proper PayPal webhook handling would be more complex
	eventType, _ := payload["event_type"].(string)

	switch eventType {
	case "PAYMENT.CAPTURE.COMPLETED":
		// Extract payment ID from webhook data
		resource, ok := payload["resource"].(map[string]interface{})
		if !ok {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid webhook resource"})
			return
		}

		paymentID, ok := resource["id"].(string)
		if !ok {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid payment ID in webhook"})
			return
		}

		// For PayPal, we need to extract metadata differently
		metadata := make(map[string]string)
		err := processSuccessfulPayment(paymentID, services.ProviderPayPal, metadata)
		if err != nil {
			c.JSON(http.StatusOK, gin.H{"error": "Failed to process payment", "details": err.Error()})
			return
		}
	default:
		// Ignore other event types
		c.JSON(http.StatusOK, gin.H{"status": "ignored"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": "processed"})
}

// processSuccessfulPayment updates donation status and creates referral when payment succeeds
func processSuccessfulPayment(paymentID string, provider services.PaymentProvider, metadata map[string]string) error {
	// Start transaction
	tx := config.DB.Begin()
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	// Find donation by payment gateway ID
	var donation models.Donation
	if err := tx.Where("payment_gateway_id = ?", paymentID).First(&donation).Error; err != nil {
		tx.Rollback()
		return fmt.Errorf("donation not found for payment ID: %s", paymentID)
	}

	// Update donation status to completed
	if err := tx.Model(&donation).Update("status", "completed").Error; err != nil {
		tx.Rollback()
		return fmt.Errorf("failed to update donation status: %w", err)
	}

	// Find and update associated referral if exists
	var referral models.Referral
	if err := tx.Where("donation_id = ?", donation.ID).First(&referral).Error; err == nil {
		// Update referral status to unpaid (ready for payout)
		if err := tx.Model(&referral).Update("status", "unpaid").Error; err != nil {
			tx.Rollback()
			return fmt.Errorf("failed to update referral status: %w", err)
		}
	}

	// Commit transaction
	if err := tx.Commit().Error; err != nil {
		return fmt.Errorf("failed to commit transaction: %w", err)
	}

	return nil
}

// processFailedPayment updates donation status when payment fails
func processFailedPayment(paymentID string, provider services.PaymentProvider) error {
	// Start transaction
	tx := config.DB.Begin()
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	// Find donation by payment gateway ID
	var donation models.Donation
	if err := tx.Where("payment_gateway_id = ?", paymentID).First(&donation).Error; err != nil {
		tx.Rollback()
		return fmt.Errorf("donation not found for payment ID: %s", paymentID)
	}

	// Update donation status to failed
	if err := tx.Model(&donation).Update("status", "failed").Error; err != nil {
		tx.Rollback()
		return fmt.Errorf("failed to update donation status: %w", err)
	}

	// Find and update associated referral if exists (mark as cancelled)
	var referral models.Referral
	if err := tx.Where("donation_id = ?", donation.ID).First(&referral).Error; err == nil {
		// Update referral status to cancelled
		if err := tx.Model(&referral).Update("status", "cancelled").Error; err != nil {
			tx.Rollback()
			return fmt.Errorf("failed to update referral status: %w", err)
		}
	}

	// Commit transaction
	if err := tx.Commit().Error; err != nil {
		return fmt.Errorf("failed to commit transaction: %w", err)
	}

	return nil
}

func HandleAffiliateDashboard(c *gin.Context) {
	// Get authenticated user from context
	user, exists := c.Get("user")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "User not found in context"})
		return
	}

	userModel, ok := user.(models.User)
	if !ok {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Invalid user data"})
		return
	}

	// Check if user has affiliate profile
	var affiliateProfile models.AffiliateProfile
	result := config.DB.Where("user_id = ?", userModel.ID).First(&affiliateProfile)
	if result.Error != nil {
		c.JSON(http.StatusForbidden, gin.H{"error": "User is not registered as an affiliate"})
		return
	}

	// Fetch all referrals for this affiliate
	var referrals []models.Referral
	if err := config.DB.Where("affiliate_user_id = ?", userModel.ID).
		Preload("Donation").
		Order("created_at DESC").
		Find(&referrals).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch referral data"})
		return
	}

	// Calculate dashboard metrics
	totalReferrals := len(referrals)
	totalClicks := 0 // This would need tracking implementation
	totalConversions := 0
	totalEarnings := int64(0)
	pendingPayouts := int64(0)
	paidPayouts := int64(0)

	// Process referral data
	referralHistory := make([]gin.H, 0, len(referrals))
	for _, referral := range referrals {
		if referral.Donation.Status == "completed" {
			totalConversions++
			totalEarnings += referral.CommissionAmount

			if referral.Status == "unpaid" {
				pendingPayouts += referral.CommissionAmount
			} else if referral.Status == "paid" {
				paidPayouts += referral.CommissionAmount
			}
		}

		// Add to referral history
		referralHistory = append(referralHistory, gin.H{
			"id":               referral.ID,
			"donation_id":      referral.Donation.ID,
			"donor_name":       referral.Donation.DonorName,
			"donor_email":      referral.Donation.DonorEmail,
			"amount":           float64(referral.Donation.Amount) / 100,
			"commission_amount": float64(referral.CommissionAmount) / 100,
			"status":           referral.Status,
			"payout_due_date":  referral.PayoutDueDate,
			"created_at":       referral.Donation.CreatedAt,
		})
	}

	// Calculate conversion rate (simplified - in real app would track clicks)
	conversionRate := 0.0
	if totalClicks > 0 {
		conversionRate = float64(totalConversions) / float64(totalClicks) * 100
	}

	// Calculate average commission per referral
	avgCommission := 0.0
	if totalReferrals > 0 {
		avgCommission = float64(totalEarnings) / float64(totalReferrals) / 100
	}

	// Return comprehensive dashboard data
	c.JSON(http.StatusOK, gin.H{
		"affiliate_profile": gin.H{
			"tracking_code":  affiliateProfile.TrackingCode,
			"status":         affiliateProfile.Status,
			"payout_details": affiliateProfile.PayoutDetails,
		},
		"metrics": gin.H{
			"total_referrals":    totalReferrals,
			"total_conversions":  totalConversions,
			"total_clicks":       totalClicks,
			"conversion_rate":    conversionRate,
			"total_earnings":     float64(totalEarnings) / 100,
			"pending_payouts":    float64(pendingPayouts) / 100,
			"paid_payouts":       float64(paidPayouts) / 100,
			"average_commission": avgCommission,
		},
		"recent_referrals": referralHistory[:min(10, len(referralHistory))], // Last 10 referrals
		"commission_breakdown": gin.H{
			"this_month": calculateMonthlyEarnings(referrals, 0),
			"last_month": calculateMonthlyEarnings(referrals, 1),
			"two_months_ago": calculateMonthlyEarnings(referrals, 2),
		},
	})
}

// Helper function to calculate earnings for a specific month offset
func calculateMonthlyEarnings(referrals []models.Referral, monthsAgo int) gin.H {
	now := time.Now()
	targetMonth := now.AddDate(0, -monthsAgo, 0)
	year, month, _ := targetMonth.Date()

	totalEarnings := int64(0)
	referralCount := 0

	for _, referral := range referrals {
		refYear, refMonth, _ := referral.Donation.CreatedAt.Date()
		if refYear == year && refMonth == month && referral.Status == "paid" {
			totalEarnings += referral.CommissionAmount
			referralCount++
		}
	}

	return gin.H{
		"earnings": float64(totalEarnings) / 100,
		"referrals": referralCount,
		"month": month.String(),
		"year": year,
	}
}

// Helper function for min
func min(a, b int) int {
	if a < b {
		return a
	}
	return b
}

// Admin handlers
func HandleAdminGetDonations(c *gin.Context) {
	// Get query parameters for filtering
	status := c.Query("status")         // "pending", "completed", "failed"
	limitStr := c.DefaultQuery("limit", "50")  // Default 50 donations
	offsetStr := c.DefaultQuery("offset", "0") // Default offset 0

	// Parse limit and offset
	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit < 1 || limit > 1000 {
		limit = 50 // Default limit
	}

	offset, err := strconv.Atoi(offsetStr)
	if err != nil || offset < 0 {
		offset = 0 // Default offset
	}

	// Build query
	query := config.DB.Model(&models.Donation{}).Preload("Referrals")

	// Apply status filter if provided
	if status != "" {
		query = query.Where("status = ?", status)
	}

	// Get total count for pagination
	var totalCount int64
	if err := query.Count(&totalCount).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to count donations"})
		return
	}

	// Fetch donations with pagination
	var donations []models.Donation
	if err := query.Order("created_at DESC").
		Limit(limit).
		Offset(offset).
		Find(&donations).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch donations"})
		return
	}

	// Calculate analytics
	totalDonations := len(donations)
	totalAmount := int64(0)
	totalWithReferrals := 0
	totalReferrals := 0
	totalCommissionAmount := int64(0)

	donationDetails := make([]gin.H, 0, len(donations))

	for _, donation := range donations {
		totalAmount += donation.Amount

		hasReferral := len(donation.Referrals) > 0
		if hasReferral {
			totalWithReferrals++
		}

		referralInfo := make([]gin.H, 0, len(donation.Referrals))
		for _, referral := range donation.Referrals {
			totalReferrals++
			totalCommissionAmount += referral.CommissionAmount

			referralInfo = append(referralInfo, gin.H{
				"id":               referral.ID,
				"affiliate_user_id": referral.AffiliateUserID,
				"commission_amount": float64(referral.CommissionAmount) / 100,
				"status":           referral.Status,
				"payout_due_date":  referral.PayoutDueDate,
			})
		}

		donationDetails = append(donationDetails, gin.H{
			"id":               donation.ID,
			"donor_name":       donation.DonorName,
			"donor_email":      donation.DonorEmail,
			"amount":           float64(donation.Amount) / 100,
			"status":           donation.Status,
			"payment_gateway_id": donation.PaymentGatewayID,
			"created_at":       donation.CreatedAt,
			"has_referral":     hasReferral,
			"referrals":        referralInfo,
		})
	}

	// Calculate averages
	avgDonationAmount := 0.0
	if totalDonations > 0 {
		avgDonationAmount = float64(totalAmount) / float64(totalDonations) / 100
	}

	avgCommissionAmount := 0.0
	if totalReferrals > 0 {
		avgCommissionAmount = float64(totalCommissionAmount) / float64(totalReferrals) / 100
	}

	// Return comprehensive admin dashboard
	c.JSON(http.StatusOK, gin.H{
		"pagination": gin.H{
			"total_count": totalCount,
			"limit":       limit,
			"offset":      offset,
			"has_more":    int64(offset+limit) < totalCount,
		},
		"analytics": gin.H{
			"total_donations":        totalDonations,
			"total_amount":           float64(totalAmount) / 100,
			"average_donation":       avgDonationAmount,
			"donations_with_referrals": totalWithReferrals,
			"referral_percentage":    float64(totalWithReferrals) / float64(totalDonations) * 100,
			"total_referrals":        totalReferrals,
			"total_commission_amount": float64(totalCommissionAmount) / 100,
			"average_commission":     avgCommissionAmount,
		},
		"donations": donationDetails,
		"filters": gin.H{
			"status": status,
		},
	})
}

func HandleAdminGetReferrals(c *gin.Context) {
	// Get query parameters for filtering
	status := c.Query("status")           // "unpaid", "paid", "cancelled"
	affiliateID := c.Query("affiliate_id") // Filter by specific affiliate
	limitStr := c.DefaultQuery("limit", "50")  // Default 50 referrals
	offsetStr := c.DefaultQuery("offset", "0") // Default offset 0

	// Parse limit and offset
	limit, err := strconv.Atoi(limitStr)
	if err != nil || limit < 1 || limit > 1000 {
		limit = 50 // Default limit
	}

	offset, err := strconv.Atoi(offsetStr)
	if err != nil || offset < 0 {
		offset = 0 // Default offset
	}

	// Build query
	query := config.DB.Model(&models.Referral{}).
		Preload("Donation").
		Preload("Affiliate")

	// Apply filters
	if status != "" {
		query = query.Where("status = ?", status)
	}

	if affiliateID != "" {
		if affiliateUUID, err := uuid.Parse(affiliateID); err == nil {
			query = query.Where("affiliate_user_id = ?", affiliateUUID)
		}
	}

	// Get total count for pagination
	var totalCount int64
	if err := query.Count(&totalCount).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to count referrals"})
		return
	}

	// Fetch referrals with pagination
	var referrals []models.Referral
	if err := query.Order("created_at DESC").
		Limit(limit).
		Offset(offset).
		Find(&referrals).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch referrals"})
		return
	}

	// Calculate analytics
	totalReferrals := len(referrals)
	totalCommissionAmount := int64(0)
	pendingPayouts := int64(0)
	paidPayouts := int64(0)
	overduePayouts := 0
	upcomingPayouts := 0

	now := time.Now()
	thirtyDaysFromNow := now.Add(30 * 24 * time.Hour)

	referralDetails := make([]gin.H, 0, len(referrals))

	for _, referral := range referrals {
		totalCommissionAmount += referral.CommissionAmount

		if referral.Status == "unpaid" {
			pendingPayouts += referral.CommissionAmount

			// Check if payout is overdue (past due date)
			if referral.PayoutDueDate.Before(now) {
				overduePayouts++
			} else if referral.PayoutDueDate.Before(thirtyDaysFromNow) {
				upcomingPayouts++
			}
		} else if referral.Status == "paid" {
			paidPayouts += referral.CommissionAmount
		}

		referralDetails = append(referralDetails, gin.H{
			"id":               referral.ID,
			"donation_id":      referral.Donation.ID,
			"donation_amount":  float64(referral.Donation.Amount) / 100,
			"donation_status":  referral.Donation.Status,
			"donor_name":       referral.Donation.DonorName,
			"donor_email":      referral.Donation.DonorEmail,
			"affiliate_user_id": referral.AffiliateUserID,
			"affiliate_email":  referral.Affiliate.Email,
			"commission_amount": float64(referral.CommissionAmount) / 100,
			"status":           referral.Status,
			"payout_due_date":  referral.PayoutDueDate,
			"created_at":       referral.Donation.CreatedAt, // Use donation created_at
			"days_overdue":     calculateDaysOverdue(referral.PayoutDueDate, now),
		})
	}

	// Calculate averages and percentages
	avgCommissionAmount := 0.0
	if totalReferrals > 0 {
		avgCommissionAmount = float64(totalCommissionAmount) / float64(totalReferrals) / 100
	}

	pendingPercentage := 0.0
	if totalCommissionAmount > 0 {
		pendingPercentage = float64(pendingPayouts) / float64(totalCommissionAmount) * 100
	}

	// Return comprehensive admin referrals dashboard
	c.JSON(http.StatusOK, gin.H{
		"pagination": gin.H{
			"total_count": totalCount,
			"limit":       limit,
			"offset":      offset,
			"has_more":    int64(offset+limit) < totalCount,
		},
		"analytics": gin.H{
			"total_referrals":       totalReferrals,
			"total_commission_amount": float64(totalCommissionAmount) / 100,
			"average_commission":    avgCommissionAmount,
			"pending_payouts":       float64(pendingPayouts) / 100,
			"paid_payouts":          float64(paidPayouts) / 100,
			"pending_percentage":    pendingPercentage,
			"overdue_payouts_count": overduePayouts,
			"upcoming_payouts_count": upcomingPayouts,
		},
		"referrals": referralDetails,
		"filters": gin.H{
			"status":       status,
			"affiliate_id": affiliateID,
		},
	})
}

// Helper function to calculate days overdue
func calculateDaysOverdue(dueDate, now time.Time) int {
	if dueDate.After(now) {
		return 0 // Not overdue
	}
	return int(now.Sub(dueDate).Hours() / 24) // Days overdue
}

func HandleAdminProcessPayouts(c *gin.Context) {
	// Input struct for payout processing
	var input struct {
		ReferralIDs []string `json:"referral_ids" binding:"required"`
		Notes       string   `json:"notes,omitempty"` // Optional notes for the payout batch
	}

	// Parse the request
	if err := c.BindJSON(&input); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request format"})
		return
	}

	if len(input.ReferralIDs) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "At least one referral ID is required"})
		return
	}

	if len(input.ReferralIDs) > 100 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Maximum 100 referrals can be processed in one batch"})
		return
	}

	// Convert string IDs to UUIDs and validate
	referralUUIDs := make([]uuid.UUID, 0, len(input.ReferralIDs))
	for _, idStr := range input.ReferralIDs {
		id, err := uuid.Parse(idStr)
		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "Invalid referral ID format",
				"referral_id": idStr,
			})
			return
		}
		referralUUIDs = append(referralUUIDs, id)
	}

	// Start database transaction for atomicity
	tx := config.DB.Begin()
	defer func() {
		if r := recover(); r != nil {
			tx.Rollback()
		}
	}()

	// Fetch referrals to validate they exist and are unpaid
	var referrals []models.Referral
	if err := tx.Where("id IN ? AND status = ?", referralUUIDs, "unpaid").
		Preload("Donation").
		Preload("Affiliate").
		Find(&referrals).Error; err != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch referrals"})
		return
	}

	// Validate all requested referrals were found and are eligible
	foundIDs := make(map[string]bool)
	for _, ref := range referrals {
		foundIDs[ref.ID.String()] = true
	}

	var invalidReferrals []string
	for _, requestedID := range input.ReferralIDs {
		if !foundIDs[requestedID] {
			invalidReferrals = append(invalidReferrals, requestedID)
		}
	}

	if len(invalidReferrals) > 0 {
		tx.Rollback()
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Some referrals are not eligible for payout",
			"invalid_referrals": invalidReferrals,
			"reason": "Referral not found or already paid",
		})
		return
	}

	// Calculate payout totals
	totalPayoutAmount := int64(0)
	affiliatePayouts := make(map[string]map[string]interface{}) // affiliate_id -> payout details

	for _, referral := range referrals {
		totalPayoutAmount += referral.CommissionAmount

		affiliateID := referral.AffiliateUserID.String()
		if affiliatePayouts[affiliateID] == nil {
			affiliatePayouts[affiliateID] = map[string]interface{}{
				"affiliate_email": referral.Affiliate.Email,
				"total_amount":    int64(0),
				"referral_count":  0,
				"referrals":       []map[string]interface{}{},
			}
		}

		// Update affiliate totals
		affiliateData := affiliatePayouts[affiliateID]
		affiliateData["total_amount"] = affiliateData["total_amount"].(int64) + referral.CommissionAmount
		affiliateData["referral_count"] = affiliateData["referral_count"].(int) + 1

		// Add referral details
		referralsList := affiliateData["referrals"].([]map[string]interface{})
		referralsList = append(referralsList, map[string]interface{}{
			"id":               referral.ID,
			"donation_amount":  float64(referral.Donation.Amount) / 100,
			"commission_amount": float64(referral.CommissionAmount) / 100,
			"donor_name":       referral.Donation.DonorName,
			"donor_email":      referral.Donation.DonorEmail,
		})
		affiliateData["referrals"] = referralsList
	}

	// Update all referrals to "paid" status
	now := time.Now()
	result := tx.Model(&models.Referral{}).
		Where("id IN ?", referralUUIDs).
		Updates(map[string]interface{}{
			"status": "paid",
		})

	if result.Error != nil {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update referral statuses"})
		return
	}

	if result.RowsAffected != int64(len(referralUUIDs)) {
		tx.Rollback()
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Some referrals could not be updated"})
		return
	}

	// Commit the transaction
	if err := tx.Commit().Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to commit payout transaction"})
		return
	}

	// Prepare response
	affiliatePayoutsArray := make([]map[string]interface{}, 0, len(affiliatePayouts))
	for affiliateID, data := range affiliatePayouts {
		data["affiliate_id"] = affiliateID
		data["total_amount"] = float64(data["total_amount"].(int64)) / 100 // Convert to dollars
		affiliatePayoutsArray = append(affiliatePayoutsArray, data)
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Payout processed successfully",
		"summary": gin.H{
			"total_referrals": len(referrals),
			"total_affiliates": len(affiliatePayouts),
			"total_payout_amount": float64(totalPayoutAmount) / 100,
			"processed_at": now,
		},
		"affiliate_payouts": affiliatePayoutsArray,
		"notes": input.Notes,
	})
}
