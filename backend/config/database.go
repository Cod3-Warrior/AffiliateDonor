package config

import (
	"log"
	"os"

	"github.com/your-username/affiliate-donor/models"
	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDatabase() {
	databaseURL := os.Getenv("DATABASE_URL")
	if databaseURL == "" {
		log.Fatal("DATABASE_URL environment variable is required")
	}

	var err error
	DB, err = gorm.Open(postgres.Open(databaseURL), &gorm.Config{})
	if err != nil {
		log.Fatal("Failed to connect to database:", err)
	}

	// Run auto migrations
	err = DB.AutoMigrate(
		&models.User{},
		&models.AffiliateProfile{},
		&models.Donation{},
		&models.Referral{},
	)
	if err != nil {
		log.Fatal("Failed to run database migrations:", err)
	}

	log.Println("Database connection established and migrations completed")
}
