# Service Booking API

REST API for a **multi-tenant service booking system** built with **NestJS, TypeORM, PostgreSQL, JWT**.  
Implements authentication, roles, booking rules, audit logs, and Swagger documentation.

---

##  Features
- **JWT Authentication** with refresh tokens
- **Role-based access control**: `ADMIN`, `STAFF`, `CUSTOMER`
- **Multi-tenant architecture** (users belong to a company)
- **Booking rules enforcement**:
    - `allowSameDay`
    - `allowNextDay`
    - `openingHours`
- **RESTful API endpoints**:
    - `POST /api/auth/login` - Login with email/password
    - `POST /api/auth/refresh` - Refresh access token
    - `POST /api/auth/logout` - Logout (invalidates refresh token)
    - `POST /api/companies` (ADMIN only)
    - `POST /api/services` (ADMIN/STAFF)
    - `POST /api/bookings` (any logged-in user, rules applied)
    - `GET /api/bookings` (ADMIN/STAFF)
    - `GET /api/bookings/me` - User's own bookings
    - `GET /api/services` - Public service listing
- **Enhanced error handling** with error codes
- **Rate limiting** for booking endpoints
- **Audit logging** for POST actions
- **Mock notification provider** integration
- **Swagger/OpenAPI documentation** at `/docs`
- **Docker support** with docker-compose
- **Database seeding** with demo data

---

##  Quick Start with Docker

### Prerequisites
- Docker & Docker Compose

### Run with Docker Compose
```bash
  # Clone the repository
git clone <repository-url>
cd service-booking-api

# Start all services (API + PostgreSQL + Redis)
docker-compose up -d

# Run database migrations
docker-compose exec api npm run migration:run

# Seed demo data
docker-compose exec api npm run seed
```

**Access the application:**
- API: http://localhost:3000/api
- Swagger docs: http://localhost:3000/docs
- PostgreSQL: localhost:5432

**Demo users:**
- Admin: `admin@demo.co` / `password`
- Staff: `staff@demo.co` / `password`
- Customer: `customer@demo.co` / `password`

---

##  Manual Setup

### Prerequisites
- Node.js ≥ 18
- PostgreSQL ≥ 15

### Install dependencies
```bash
  npm install
```

### Configure environment
```bash
  cp env.example .env
```
Update `.env` with your database connection, JWT secret, etc.

### Database setup
```bash
# Generate migrations (if entities changed)
npm run migration:gen

# Apply migrations
npm run migration:run

# Seed demo data
npm run seed
```

### Start development server
```bash
npm run start:dev
```

---

##  Docker Commands

```bash
# Build and start all services
docker-compose up -d

# View logs
docker-compose logs -f api

# Stop all services
docker-compose down

# Rebuild and restart
docker-compose up -d --build

# Access API container shell
docker-compose exec api sh

# Run migrations in container
docker-compose exec api npm run migration:run

# Seed data in container
docker-compose exec api npm run seed
```

---

##  API Documentation

### Authentication Flow
1. **Login**: `POST /api/auth/login`
   ```json
   {
     "email": "admin@demo.co",
     "password": "password"
   }
   ```
   Returns: `{ "access_token": "...", "refresh_token": "..." }`

2. **Use access token**: Add `Authorization: Bearer <access_token>` header

3. **Refresh token**: `POST /api/auth/refresh`
   ```json
   {
     "refresh_token": "..."
   }
   ```

4. **Logout**: `POST /api/auth/logout` (requires valid access token)

### Rate Limiting
The API implements rate limiting for booking endpoints to prevent abuse:

- **Booking Creation**: 5 bookings per minute per user
- **Booking Listing**: 30 requests per minute per user
- **User Bookings**: 20 requests per minute per user

Rate limit headers are included in responses:
- `X-RateLimit-Limit`: Maximum requests allowed
- `X-RateLimit-Remaining`: Remaining requests in current window
- `X-RateLimit-Reset`: Time when the rate limit resets
- `Retry-After`: Seconds to wait before retrying (when limit exceeded)

### Error Response Format
```json
{
  "statusCode": 400,
  "message": "Booking rules violation: Same-day bookings are not allowed",
  "errorCode": "BIZ_001",
  "timestamp": "2025-01-10T14:30:00.000Z"
}
```

### Available Error Codes
- `AUTH_001` - Invalid credentials
- `AUTH_002` - Token expired
- `AUTH_003` - Invalid token
- `AUTH_004` - Invalid refresh token
- `AUTHZ_001` - Insufficient permissions
- `AUTHZ_002` - Cross-company access
- `BIZ_001` - Booking rules violation
- `BIZ_002` - Timeslot already booked
- `BIZ_003` - Service not found
- `BIZ_004` - Company not found
- `BIZ_005` - User not found
- `VAL_001` - Invalid date range
- `VAL_002` - Invalid booking duration
- `SYS_001` - Internal server error
- `SYS_002` - Database error
- `SYS_003` - External service error
- `RATE_001` - Rate limit exceeded

---

##  Development

### Available Scripts
```bash
    npm run start          # Start production server
    npm run start:dev      # Start development server with hot reload
    npm run build          # Build for production
    npm run migration:gen  # Generate new migration
    npm run migration:run  # Run pending migrations
    npm run seed           # Seed demo data
```


---

## 🔧 Environment Variables

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=service_booking

# JWT
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES=2d

# Application
NODE_ENV=development
PORT=3000
```

---
