package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type User struct {
	ID           uuid.UUID `json:"id" gorm:"type:uuid;primaryKey;default:gen_random_uuid()"`
	Email        string    `json:"email" gorm:"unique;not null"`
	PasswordHash string    `json:"-" gorm:"not null"` // Don't include in JSON responses
	Role         string    `json:"role" gorm:"default:'donor'"`
	CreatedAt    time.Time `json:"created_at"`

	// Relationships
	AffiliateProfile *AffiliateProfile `json:"affiliate_profile,omitempty" gorm:"foreignKey:UserID"`
}

type AffiliateProfile struct {
	UserID        uuid.UUID `json:"user_id" gorm:"type:uuid;primaryKey"`
	TrackingCode  string    `json:"tracking_code" gorm:"unique;not null"`
	Status        string    `json:"status" gorm:"default:'pending'"`
	PayoutDetails string    `json:"payout_details,omitempty" gorm:"type:jsonb"`

	// Relationships
	User User `json:"user" gorm:"constraint:OnUpdate:CASCADE,OnDelete:CASCADE;"`
}

type Donation struct {
	ID               uuid.UUID `json:"id" gorm:"type:uuid;primaryKey;default:gen_random_uuid()"`
	DonorName        string    `json:"donor_name" gorm:"not null"`
	DonorEmail       string    `json:"donor_email" gorm:"not null"`
	Amount           int64     `json:"amount" gorm:"not null"` // Amount in cents
	Status           string    `json:"status" gorm:"default:'pending'"`
	PaymentGatewayID string    `json:"payment_gateway_id,omitempty" gorm:"unique"`
	CreatedAt        time.Time `json:"created_at"`

	// Relationships
	Referrals []Referral `json:"referrals,omitempty" gorm:"foreignKey:DonationID"`
}

type Referral struct {
	ID              uuid.UUID `json:"id" gorm:"type:uuid;primaryKey;default:gen_random_uuid()"`
	DonationID      uuid.UUID `json:"donation_id"`
	AffiliateUserID uuid.UUID `json:"affiliate_user_id"`
	CommissionAmount int64    `json:"commission_amount" gorm:"not null"` // Amount in cents
	Status          string    `json:"status" gorm:"default:'unpaid'"`
	PayoutDueDate   time.Time `json:"payout_due_date"`

	// Relationships
	Donation Donation `json:"donation,omitempty" gorm:"constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"`
	Affiliate User    `json:"affiliate,omitempty" gorm:"foreignKey:AffiliateUserID;constraint:OnUpdate:CASCADE,OnDelete:SET NULL;"`
}

// BeforeCreate hook to generate UUIDs
func (u *User) BeforeCreate(tx *gorm.DB) (err error) {
	if u.ID == uuid.Nil {
		u.ID = uuid.New()
	}
	return
}

func (d *Donation) BeforeCreate(tx *gorm.DB) (err error) {
	if d.ID == uuid.Nil {
		d.ID = uuid.New()
	}
	return
}

func (r *Referral) BeforeCreate(tx *gorm.DB) (err error) {
	if r.ID == uuid.Nil {
		r.ID = uuid.New()
	}
	return
}
