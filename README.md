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

- `GET /health` - Health check
- `POST /api/requests` - Create service request
- `POST /api/payments/stripe` - Stripe payment
- `POST /api/payments/paypal` - PayPal payment
- `POST /api/payments/mobile` - Mobile money payment

### Admin Endpoints (Protected)

- `POST /api/admin/login` - Admin login
- `GET /api/admin/requests` - Get all requests
- `GET /api/admin/requests/:id` - Get request by ID
- `PATCH /api/admin/requests/:id/status` - Update request status
- `GET /api/admin/stats` - Get statistics

See [TESTING_GUIDE.md](./TESTING_GUIDE.md) for detailed API documentation and examples.

## Testing

Run the automated test script:
```bash
node test-api.js
```

Or use Postman/curl - see [TESTING_GUIDE.md](./TESTING_GUIDE.md) for examples.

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

MIT

