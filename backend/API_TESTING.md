# API Testing Guide

## 🧪 Testing the Authentication System

### 1. Register a New User

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### 2. Login to Get JWT Token

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Response:**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "email": "test@example.com",
    "role": "donor"
  }
}
```

### 3. Use Protected Route with Token

```bash
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
```

**Response:**
```json
{
  "user": {
    "id": "uuid-here",
    "email": "test@example.com",
    "role": "donor"
  }
}
```

### 4. Test Unauthorized Access

```bash
# Without token
curl -X GET http://localhost:8080/api/auth/me
# Returns: {"error": "Authorization header required"}

# With invalid token
curl -X GET http://localhost:8080/api/auth/me \
  -H "Authorization: Bearer invalid_token"
# Returns: {"error": "Invalid or expired token"}
```

### 5. Test Admin Routes (Requires Admin Role)

```bash
curl -X GET http://localhost:8080/api/admin/donations \
  -H "Authorization: Bearer YOUR_JWT_TOKEN_HERE"
# Returns: {"error": "Admin access required"} (if user is not admin)
```

## 🔍 Middleware Features

- **Token Validation**: Verifies JWT signature and expiration
- **User Verification**: Ensures user still exists in database
- **Role-Based Access**: Admin routes require admin role
- **Error Handling**: Clear error messages for different failure scenarios
- **Context Injection**: User data available in request context
