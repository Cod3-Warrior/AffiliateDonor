# AffiliateDonor Backend

A comprehensive affiliate marketing and donation platform backend built with Go, Gin, GORM, and PostgreSQL.

## 🚀 Technology Stack

- **Language**: Go (Golang)
- **Web Framework**: Gin
- **Database**: PostgreSQL
- **ORM**: GORM with PostgreSQL driver
- **Configuration**: godotenv for environment variables

## 📁 Project Structure

```
affiliate-donor/
├── go.mod                 # Go module definition with dependencies
├── .env.example          # Environment variables template
├── main.go               # Application entry point
├── config/
│   └── database.go       # Database connection and migration setup
├── models/
│   └── models.go         # GORM model definitions
├── routes/
│   └── routes.go         # API route definitions
└── handlers/
    └── stub_handlers.go  # API handler stubs
```

## 🏗️ Architecture

### Models

- **User**: Core user entity with authentication details
- **AffiliateProfile**: Extended profile for affiliate users
- **Donation**: Donation records with payment tracking
- **Referral**: Commission tracking for affiliate referrals

### API Structure

- **Auth Routes** (`/api/auth`): User registration, login, and profile
- **Donation Routes** (`/api/donations`): Donation creation and processing
- **Affiliate Routes** (`/api/affiliates`): Affiliate registration and dashboard
- **Admin Routes** (`/api/admin`): Administrative functions

## 🛠️ Getting Started

### Prerequisites

- Go 1.21 or later
- PostgreSQL database
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/affiliate-donor.git
   cd affiliate-donor
   ```

2. **Install dependencies**
   ```bash
   go mod tidy
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Set up PostgreSQL database**
   ```sql
   CREATE DATABASE affiliate_donor;
   ```

5. **Run the application**
   ```bash
   go run main.go
   ```

The server will start on `http://localhost:8080`

## 📡 API Endpoints

## 🔐 Authentication

The API uses JWT (JSON Web Tokens) for authentication. After logging in, include the token in the Authorization header for protected routes.

### Authentication Flow

1. **Register**: `POST /api/auth/register`
2. **Login**: `POST /api/auth/login` (returns JWT token)
3. **Use Protected Routes**: Include `Authorization: Bearer <token>` header

### Protected Routes

Routes marked with 🔒 require authentication:

#### Authentication Routes
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login (returns JWT token)
- `GET /api/auth/me` 🔒 - Get current user profile

#### Donation Routes
- `POST /api/donations` 🔒 - Create a new donation

#### Affiliate Routes
- `POST /api/affiliates/register` 🔒 - Register as an affiliate
- `GET /api/affiliates/dashboard` 🔒 - Get affiliate dashboard data

### Register as an Affiliate

Allows a registered user to become an affiliate and get a unique tracking code for commissions.

```bash
curl -X POST http://localhost:8080/api/affiliates/register \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "payout_method": "paypal",
    "payout_details": {
      "email": "affiliate@example.com"
    }
  }'
```

**Supported Payout Methods:**
- `paypal`: Requires `email` field
- `bank`: Requires `account_holder_name`, `account_number`, `routing_number`, `bank_name`
- `crypto`: Requires `wallet_address` and `currency` (btc, eth, usdc, usdt)

**Bank Transfer Example:**
```json
{
  "payout_method": "bank",
  "payout_details": {
    "account_holder_name": "John Doe",
    "account_number": "1234567890",
    "routing_number": "021000021",
    "bank_name": "Chase Bank"
  }
}
```

**Crypto Example:**
```json
{
  "payout_method": "crypto",
  "payout_details": {
    "wallet_address": "0x742d35Cc6565F4...",
    "currency": "eth"
  }
}
```

**Success Response:**
```json
{
  "message": "Affiliate registration successful",
  "affiliate_profile": {
    "user_id": "uuid-here",
    "tracking_code": "AFFABC123",
    "status": "active",
    "payout_details": "{\"email\":\"affiliate@example.com\"}"
  },
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "role": "affiliate"
  }
}
```

### Get Affiliate Dashboard

```bash
curl -X GET http://localhost:8080/api/affiliates/dashboard \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

**Success Response:**
```json
{
  "affiliate_profile": {
    "tracking_code": "AFF123",
    "status": "active",
    "payout_details": "{\"method\":\"paypal\",\"email\":\"affiliate@example.com\"}"
  },
  "metrics": {
    "total_referrals": 25,
    "total_conversions": 18,
    "total_clicks": 0,
    "conversion_rate": 0,
    "total_earnings": 180.00,
    "pending_payouts": 45.00,
    "paid_payouts": 135.00,
    "average_commission": 7.20
  },
  "recent_referrals": [
    {
      "id": "uuid-here",
      "donation_id": "uuid-here",
      "donor_name": "Jane Smith",
      "donor_email": "jane@example.com",
      "amount": 100.00,
      "commission_amount": 10.00,
      "status": "unpaid",
      "payout_due_date": "2024-02-14T10:30:00Z",
      "created_at": "2024-01-15T10:30:00Z"
    }
  ],
  "commission_breakdown": {
    "this_month": {
      "earnings": 45.00,
      "referrals": 5,
      "month": "January",
      "year": 2024
    },
    "last_month": {
      "earnings": 135.00,
      "referrals": 15,
      "month": "December",
      "year": 2023
    }
  }
**Note:** Click tracking (total_clicks, conversion_rate) requires additional implementation for tracking affiliate link visits.

### Get Admin Donations

```bash
# Get all donations (paginated)
curl -X GET "http://localhost:8080/api/admin/donations?limit=10&offset=0" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"

# Filter by status
curl -X GET "http://localhost:8080/api/admin/donations?status=completed" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
```

**Query Parameters:**
- `status` (optional): Filter by donation status ("pending", "completed", "failed")
- `limit` (optional): Number of donations per page (default: 50, max: 1000)
- `offset` (optional): Number of donations to skip (default: 0)

**Success Response:**
```json
{
  "pagination": {
    "total_count": 1250,
    "limit": 10,
    "offset": 0,
    "has_more": true
  },
  "analytics": {
    "total_donations": 10,
    "total_amount": 1250.00,
    "average_donation": 125.00,
    "donations_with_referrals": 7,
    "referral_percentage": 70.0,
    "total_referrals": 7,
    "total_commission_amount": 125.00,
    "average_commission": 17.86
  },
  "donations": [
    {
      "id": "uuid-here",
      "donor_name": "Jane Smith",
      "donor_email": "jane@example.com",
      "amount": 150.00,
      "status": "completed",
      "payment_gateway_id": "pg_a1b2c3...",
      "created_at": "2024-01-15T10:30:00Z",
      "has_referral": true,
      "referrals": [
        {
          "id": "uuid-here",
          "affiliate_user_id": "uuid-here",
          "commission_amount": 15.00,
          "status": "unpaid",
          "payout_due_date": "2024-02-14T10:30:00Z"
        }
      ]
    }
  ],
  "filters": {
    "status": "completed"
  }
}
```

#### Admin Routes
- `GET /api/admin/donations` 🔒👑 - Get all donations (admin only)
- `GET /api/admin/referrals` 🔒👑 - Get all referrals (admin only)
- `POST /api/admin/payouts` 🔒👑 - Process affiliate commission payouts

### Process Affiliate Payouts

```bash
curl -X POST http://localhost:8080/api/admin/payouts \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "referral_ids": [
      "uuid-1",
      "uuid-2",
      "uuid-3"
    ],
    "notes": "Monthly affiliate commission payout - January 2024"
  }'
```

**Request Body:**
- `referral_ids` (required): Array of referral UUIDs to process (max 100)
- `notes` (optional): Notes for the payout batch

**Success Response:**
```json
{
  "message": "Payout processed successfully",
  "summary": {
    "total_referrals": 3,
    "total_affiliates": 2,
    "total_payout_amount": 45.00,
    "processed_at": "2024-01-15T10:30:00Z"
  },
  "affiliate_payouts": [
    {
      "affiliate_id": "uuid-here",
      "affiliate_email": "affiliate1@example.com",
      "total_amount": 25.00,
      "referral_count": 2,
      "referrals": [
        {
          "id": "uuid-1",
          "donation_amount": 150.00,
          "commission_amount": 15.00,
          "donor_name": "Jane Smith",
          "donor_email": "jane@example.com"
        },
        {
          "id": "uuid-2",
          "donation_amount": 100.00,
          "commission_amount": 10.00,
          "donor_name": "Bob Johnson",
          "donor_email": "bob@example.com"
        }
      ]
    },
    {
      "affiliate_id": "uuid-here",
      "affiliate_email": "affiliate2@example.com",
      "total_amount": 20.00,
      "referral_count": 1,
      "referrals": [
        {
          "id": "uuid-3",
          "donation_amount": 200.00,
          "commission_amount": 20.00,
          "donor_name": "Alice Brown",
          "donor_email": "alice@example.com"
        }
      ]
    }
  ],
  "notes": "Monthly affiliate commission payout - January 2024"
}
```

**Error Responses:**
```json
// Invalid referral IDs
{
  "error": "Some referrals are not eligible for payout",
  "invalid_referrals": ["uuid-invalid"],
  "reason": "Referral not found or already paid"
}

// Invalid ID format
{
  "error": "Invalid referral ID format",
  "referral_id": "not-a-uuid"
}
```

### Get Admin Referrals

```bash
# Get all referrals (paginated)
curl -X GET "http://localhost:8080/api/admin/referrals?limit=10&offset=0" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"

# Filter by status
curl -X GET "http://localhost:8080/api/admin/referrals?status=unpaid" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"

# Filter by specific affiliate
curl -X GET "http://localhost:8080/api/admin/referrals?affiliate_id=uuid-here" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
```

**Query Parameters:**
- `status` (optional): Filter by referral status ("unpaid", "paid", "cancelled")
- `affiliate_id` (optional): Filter by specific affiliate UUID
- `limit` (optional): Number of referrals per page (default: 50, max: 1000)
- `offset` (optional): Number of referrals to skip (default: 0)

**Success Response:**
```json
{
  "pagination": {
    "total_count": 850,
    "limit": 10,
    "offset": 0,
    "has_more": true
  },
  "analytics": {
    "total_referrals": 10,
    "total_commission_amount": 125.00,
    "average_commission": 12.50,
    "pending_payouts": 75.00,
    "paid_payouts": 50.00,
    "pending_percentage": 60.0,
    "overdue_payouts_count": 3,
    "upcoming_payouts_count": 5
  },
  "referrals": [
    {
      "id": "uuid-here",
      "donation_id": "uuid-here",
      "donation_amount": 100.00,
      "donation_status": "completed",
      "donor_name": "Jane Smith",
      "donor_email": "jane@example.com",
      "affiliate_user_id": "uuid-here",
      "affiliate_email": "affiliate@example.com",
      "commission_amount": 10.00,
      "status": "unpaid",
      "payout_due_date": "2024-02-14T10:30:00Z",
      "created_at": "2024-01-15T10:30:00Z",
      "days_overdue": 2
    }
  ],
  "filters": {
    "status": "unpaid",
    "affiliate_id": null
  }
}
```

### API Usage Examples

#### Create a Donation

```bash
# Donation with Stripe (default)
curl -X POST http://localhost:8080/api/donations \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 50.00,
    "donor_name": "John Doe",
    "donor_email": "john@example.com",
    "affiliate_code": "AFF123"
  }'

# Donation with PayPal
curl -X POST http://localhost:8080/api/donations?payment_method=paypal \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "amount": 100.00,
    "donor_name": "Jane Smith",
    "donor_email": "jane@example.com"
  }'
```

**Query Parameters:**
- `payment_method` (optional): "card"/"stripe" or "paypal" (default: "card")

**Response:**
```json
{
  "message": "Payment intent created successfully",
  "donation": {
    "id": "uuid-here",
    "donor_name": "John Doe",
    "donor_email": "john@example.com",
    "amount": 50.00,
    "status": "pending",
    "payment_gateway_id": "pay_a1b2c3...",
    "created_at": "2024-01-15T10:30:00Z"
  },
  "payment_intent": {
    "id": "pi_1234567890",
    "client_secret": "pi_1234567890_secret_...",
    "amount": 5000,
    "currency": "usd",
    "status": "requires_payment_method",
    "provider": "stripe",
    "payment_method": "card",
    "description": "Donation from John Doe"
  },
  "referral": {
    "id": "uuid-here",
    "commission_amount": 5.00,
    "status": "pending",
    "payout_due_date": "2024-02-14T10:30:00Z"
  }
}
```

#### Webhook Routes
- `POST /api/webhooks/stripe` - Stripe payment webhooks
- `POST /api/webhooks/paypal` - PayPal payment webhooks

### Middleware

The API includes several middleware components:

- **AuthRequired**: Validates JWT tokens for protected routes
- **AdminRequired**: Ensures user has admin role
- **OptionalAuth**: Attaches user info if token present but doesn't require it

### Token Expiration

JWT tokens expire after 24 hours. Use the refresh token endpoint (when implemented) or login again to get a new token.

### Donations
- `POST /api/donations` - Create a new donation

### Affiliates
- `POST /api/affiliates/register` - Register as affiliate
- `GET /api/affiliates/dashboard` - Get affiliate dashboard data

### Admin
- `GET /api/admin/donations` - Get all donations
- `GET /api/admin/referrals` - Get all referrals
- `POST /api/admin/payouts` - Process affiliate payouts

## 🔧 Development

### Database Migrations

The application uses GORM's auto-migration feature. When you run the application, it will automatically create/update the database tables based on the model definitions.

### Adding New Features

1. **Models**: Add new structs to `models/models.go`
2. **Handlers**: Implement handlers in `handlers/` directory
3. **Routes**: Add routes to `routes/routes.go`
4. **Update main.go**: Ensure new packages are imported

### Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgres://user:password@localhost:5432/affiliate_donor` |
| `JWT_SECRET` | Secret key for JWT token signing | `your-super-secret-jwt-key-change-this-in-production` |

## 🧪 Testing

```bash
# Run tests (when implemented)
go test ./...

# Run specific package tests
go test ./handlers
```

## 📚 Dependencies

- **Gin**: HTTP web framework
- **GORM**: ORM library
- **godotenv**: Environment variable loading
- **PostgreSQL driver**: Database connectivity

## 🚀 Deployment

1. Build the application:
   ```bash
   go build -o affiliate-donor main.go
   ```

2. Set environment variables in production

3. Run the binary:
   ```bash
   ./affiliate-donor
   ```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

Built with ❤️ using Go and modern web technologies.
