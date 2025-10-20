package routes

import (
	"github.com/gin-gonic/gin"
	"github.com/your-username/affiliate-donor/handlers"
	"github.com/your-username/affiliate-donor/middleware"
)

func SetupRouter() *gin.Engine {
	router := gin.Default()

	// API routes
	api := router.Group("/api")
	{
		// Auth routes
		auth := api.Group("/auth")
		{
			auth.POST("/register", handlers.HandleUserRegister)
			auth.POST("/login", handlers.HandleUserLogin)
			auth.GET("/me", middleware.AuthRequired(), handlers.HandleGetMe) // Protected route
		}

		// Donation routes
		donations := api.Group("/donations")
		{
			donations.POST("/", middleware.AuthRequired(), handlers.HandleCreateDonation) // Protected route
		}

		// Affiliate routes (protected)
		affiliates := api.Group("/affiliates")
		{
			affiliates.POST("/register", middleware.AuthRequired(), handlers.HandleAffiliateRegister)
			affiliates.GET("/dashboard", middleware.AuthRequired(), handlers.HandleAffiliateDashboard)
		}

		// Admin routes (protected + admin only)
		admin := api.Group("/admin")
		{
			admin.Use(middleware.AuthRequired()) // All admin routes require auth
			admin.Use(middleware.AdminRequired()) // All admin routes require admin role
			admin.GET("/donations", handlers.HandleAdminGetDonations)
			admin.GET("/referrals", handlers.HandleAdminGetReferrals)
			admin.POST("/payouts", handlers.HandleAdminProcessPayouts)
		}
		// Webhook routes (no auth required for webhooks)
		webhooks := api.Group("/webhooks")
		{
			webhooks.POST("/stripe", handlers.HandleStripeWebhook)
			webhooks.POST("/paypal", handlers.HandlePayPalWebhook)
		}
	}

	return router
}
