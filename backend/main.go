package main

import (
	"log"

	"github.com/joho/godotenv"
	"github.com/your-username/affiliate-donor/config"
	"github.com/your-username/affiliate-donor/routes"
)

func main() {
	// Load environment variables
	err := godotenv.Load()
	if err != nil {
		log.Println("Warning: .env file not found, using system environment variables")
	}

	// Connect to database
	config.ConnectDatabase()

	// Setup routes
	router := routes.SetupRouter()

	// Start server
	log.Println("🚀 AffiliateDonor API server starting on :8080")
	log.Fatal(router.Run(":8080"))
}
