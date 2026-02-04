# SomOman Backend API

Production-ready backend for SomOman service-request web application.

## Tech Stack

- **Node.js** + **Express.js**
- **MongoDB** (Mongoose)
- **JWT** Authentication
- **Stripe** & **PayPal** Payment Integration
- **Cloudinary** (File Uploads)
- **Nodemailer** (Email Notifications)

## Features

- ✅ RESTful API
- ✅ MVC Architecture
- ✅ JWT Authentication (Admin only)
- ✅ Time Slot Management (Max 10 per slot)
- ✅ Multiple Payment Methods (Stripe, PayPal, Mobile Money)
- ✅ File Upload (Cloudinary)
- ✅ Email Notifications
- ✅ Input Validation & Sanitization
- ✅ Error Handling
- ✅ Security Best Practices

## Prerequisites

- Node.js (v18 or higher)
- MongoDB (Atlas or local)
- npm or yarn

## Installation

1. **Clone the repository:**

   ```bash
   git clone <your-repo-url>
   cd backend
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Set up environment variables:**

   ```bash
   cp .env.example .env
   ```

   Then edit `.env` and add your actual values:

   ```env
   MONGODB_URI=your-mongodb-connection-string
   JWT_SECRET=your-secret-key
   CORS_ORIGIN=*
   PORT=5000
   # ... etc
   ```

4. **Create an admin account:**
   ```bash
   node scripts/createAdmin.js admin@example.com yourpassword
   ```

## Running the Server

**Development mode (with auto-reload):**

```bash
npm run dev
```

**Production mode:**

```bash
npm start
```

Server will run on `http://localhost:5000` (or PORT from .env)

## API Endpoints

### Public Endpoints

#### `GET /health`

Health check endpoint.

**Response (200):**

```json
{
  "status": "ok",
  "service": "SomOman API"
}
```

#### `POST /api/requests`

Create a new service request.

**Request Body:**

```json
{
  "fullName": "Ahmed Hassan",
  "age": 28,
  "phone": "+252612345678",
  "location": "Hargeisa",
  "serviceType": "Visa Application",
  "serviceCategory": "Oman Visit Visa",
  "preferredDate": "2026-03-15",
  "preferredTime": "14:00",
  "description": "Need visa for business trip",
  "paymentMethod": "stripe"
}
```

**Response (201):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "fullName": "Ahmed Hassan",
    "status": "pending",
    "paymentStatus": "pending",
    ...
  },
  "whatsappSummary": "..."
}
```

**Note:** Can also accept `multipart/form-data` with a `document` file (JPG, PNG, PDF, max 5MB).

#### `POST /api/payments/stripe`

Process payment via Stripe.

**Request Body:**

```json
{
  "requestId": "REQUEST_ID",
  "amount": 100,
  "currency": "usd",
  "token": "tok_visa"
}
```

#### `POST /api/payments/paypal`

Process payment via PayPal.

**Request Body:**

```json
{
  "requestId": "REQUEST_ID",
  "amount": 100,
  "currency": "USD"
}
```

#### `POST /api/payments/mobile`

Process payment via Mobile Money (EVC/ZAAD).

**Request Body:**

```json
{
  "requestId": "REQUEST_ID",
  "transactionId": "EVC123456789",
  "amount": 100,
  "provider": "evc"
}
```

**Valid providers:** `evc`, `zaad`

### Admin Endpoints (Protected)

All admin endpoints require `Authorization: Bearer <token>` header.

#### `POST /api/admin/login`

Admin authentication.

**Request Body:**

```json
{
  "email": "admin@example.com",
  "password": "yourpassword"
}
```

**Response (200):**

```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "_id": "...",
    "email": "admin@example.com",
    "role": "admin"
  }
}
```

#### `GET /api/admin/requests`

Get all service requests with pagination.

**Query Parameters:**

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10)
- `status`: Filter by status (optional)
- `paymentStatus`: Filter by payment status (optional)

**Response (200):**

```json
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 5,
    "pages": 1
  }
}
```

#### `GET /api/admin/requests/:id`

Get a specific request by ID.

**Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "fullName": "...",
    ...
  }
}
```

#### `PATCH /api/admin/requests/:id/status`

Update request status.

**Request Body:**

```json
{
  "status": "approved"
}
```

**Valid status values:** `pending`, `in_progress`, `approved`, `rejected`, `completed`, `confirmed`

**Response (200):**

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "status": "approved",
    ...
  }
}
```

#### `GET /api/admin/stats`

Get dashboard statistics.

**Response (200):**

```json
{
  "success": true,
  "stats": {
    "total": 50,
    "pending": 10,
    "in_progress": 5,
    "approved": 20,
    "rejected": 3,
    "completed": 12,
    "paid": 35,
    "pendingPayment": 15
  }
}
```

## Testing with Postman

### Import Postman Collection

1. **Open Postman** (download from [postman.com](https://www.postman.com/downloads/) if needed)
2. **Click Import** button (top left)
3. **Select File** tab
4. **Choose** `POSTMAN_COLLECTION.json` from the `backend` folder
5. **Click Import**

### Collection Features

- ✅ Pre-configured requests for all endpoints
- ✅ Automatic token management (saves token after login)
- ✅ Auto-save request IDs
- ✅ Collection variables: `baseUrl`, `token`, `requestId`

### Quick Start Testing

#### Step 1: Health Check

1. Open **"Health Check"** request
2. Click **Send**
3. Expected: `200 OK` with `{"status": "ok", "service": "SomOman API"}`

#### Step 2: Create Service Request

1. Open **"Requests" → "Create Service Request"**
2. Review/modify the JSON body:
   ```json
   {
     "fullName": "Ahmed Hassan",
     "age": 28,
     "phone": "+252612345678",
     "location": "Hargeisa",
     "serviceType": "Visa Application",
     "serviceCategory": "Oman Visit Visa",
     "preferredDate": "2026-03-15",
     "preferredTime": "14:00",
     "description": "Need visa for business trip",
     "paymentMethod": "stripe"
   }
   ```
3. Click **Send**
4. Expected: `201 Created` with request data
5. The `requestId` is automatically saved

#### Step 3: Admin Login

1. Open **"Admin" → "Login"**
2. Update email/password in body:
   ```json
   {
     "email": "admin@example.com",
     "password": "yourpassword"
   }
   ```
3. Click **Send**
4. Expected: `200 OK` with token
5. The `token` is automatically saved and used for protected routes

#### Step 4: Test Protected Routes

All routes under **"Admin"** folder automatically use the saved token:

- **Get All Requests** - Lists all service requests with pagination
- **Get Request by ID** - Get specific request details
- **Update Request Status** - Change request status (pending, approved, etc.)
- **Get Statistics** - Dashboard statistics

### Detailed API Examples

#### Create Request with File Upload

1. Open **"Requests" → "Create Request with File Upload"**
2. Body type: **form-data**
3. Add all fields + select a file for `document` (JPG, PNG, or PDF, max 5MB)
4. Click **Send**

#### Stripe Payment

1. Open **"Payments" → "Stripe Payment"**
2. Body includes `requestId` (auto-filled from collection variable)
3. Use test tokens: `tok_visa`, `tok_mastercard`, `tok_chargeDeclined`
4. Click **Send**

#### PayPal Payment

1. Open **"Payments" → "PayPal Payment"**
2. Body includes `requestId` and amount
3. Click **Send**

#### Mobile Money Payment

1. Open **"Payments" → "Mobile Money Payment (EVC/ZAAD)"**
2. Body includes `requestId`, `transactionId`, `amount`, and `provider` (evc/zaad)
3. Click **Send**

### Postman Tips

**Collection Variables:**

- `baseUrl`: `http://localhost:5000` (change if different port)
- `token`: Auto-saved after login
- `requestId`: Auto-saved after creating request

**Update Base URL:**

1. Click collection name
2. Go to **Variables** tab
3. Update `baseUrl` value
4. Save

**Run Collection:**

1. Click **...** on collection
2. Select **Run collection**
3. Configure iterations
4. Click **Run**

### Manual Testing (cURL Examples)

**Health Check:**

```bash
curl http://localhost:5000/health
```

**Create Request:**

```bash
curl -X POST http://localhost:5000/api/requests \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Ahmed Hassan",
    "age": 28,
    "phone": "+252612345678",
    "location": "Hargeisa",
    "serviceType": "Visa Application",
    "serviceCategory": "Oman Visit Visa",
    "preferredDate": "2026-03-15",
    "preferredTime": "14:00",
    "description": "Need visa",
    "paymentMethod": "stripe"
  }'
```

**Admin Login:**

```bash
curl -X POST http://localhost:5000/api/admin/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@example.com",
    "password": "yourpassword"
  }'
```

**Get All Requests (with token):**

```bash
curl -X GET "http://localhost:5000/api/admin/requests?page=1&limit=10" \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Troubleshooting

**Token Expired (401 Unauthorized):**

- Run **"Admin → Login"** again to get a new token

**Request Not Found (404):**

- Check if `requestId` variable is set
- Verify the request exists in database

**Time Slot Full (400):**

- Error: `"This time slot is full. Please choose another available time."`
- Solution: Change `preferredDate` or `preferredTime` in request body

**Server Not Running:**

- Error: Connection refused
- Solution: Run `npm start` in the backend directory

**Invalid File Type (400):**

- Error: `"Invalid file type. Only JPG, PNG, and PDF are allowed."`
- Solution: Use valid file types (JPG, PNG, or PDF, max 5MB)

## Project Structure

```
backend/
├── src/
│   ├── controllers/    # Request handlers
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── middleware/     # Auth, error, upload middleware
│   ├── services/       # Business logic (payments, notifications, etc.)
│   └── utils/          # Helper functions
├── config/             # Configuration files (DB, Cloudinary, etc.)
├── scripts/            # Utility scripts
├── server.js           # Server entry point
├── app.js              # Express app setup
└── package.json
```

## Environment Variables

Required environment variables (see `.env.example`):

- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `CORS_ORIGIN` - Allowed CORS origin
- `PORT` - Server port (default: 5000)
- `CLOUDINARY_CLOUD_NAME` - Cloudinary cloud name
- `CLOUDINARY_API_KEY` - Cloudinary API key
- `CLOUDINARY_API_SECRET` - Cloudinary API secret
- `SMTP_HOST` - SMTP server host
- `SMTP_PORT` - SMTP port
- `SMTP_USER` - SMTP username
- `SMTP_PASS` - SMTP password
- `ADMIN_NOTIFICATION_EMAIL` - Email for admin notifications
- `STRIPE_SECRET_KEY` - Stripe secret key
- `PAYPAL_CLIENT_ID` - PayPal client ID
- `PAYPAL_CLIENT_SECRET` - PayPal client secret
- `PAYPAL_MODE` - PayPal mode (sandbox/live)

## Security Notes

- Never commit `.env` files (already in `.gitignore`)
- Use strong `JWT_SECRET` in production
- Set proper `CORS_ORIGIN` in production (not `*`)
- Use HTTPS in production
- Keep dependencies updated

## License
