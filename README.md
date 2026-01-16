# PayPal LMS Payment Integration

A full-stack payment integration for premium LMS access using PayPal.

## Features
- ✅ PayPal Smart Payment Buttons (PayPal, Pay Later, Debit/Credit Card)
- ✅ Secure backend API with Express and PayPal SDK
- ✅ React frontend with access control
- ✅ Sandbox environment for testing

## Quick Start

### Prerequisites
- Node.js installed
- PayPal Developer account (for testing with real credentials)

### Installation

1. **Install Backend Dependencies**
```bash
cd server
npm install
```

2. **Install Frontend Dependencies**
```bash
npm install
```

### Configuration

Create `server/.env` file with your PayPal credentials:
```env
PAYPAL_CLIENT_ID=your_sandbox_client_id_here
PAYPAL_CLIENT_SECRET=your_sandbox_client_secret_here
PORT=5555
```

> **Note:** Get your credentials from [PayPal Developer Dashboard](https://developer.paypal.com/dashboard/)

### Running the Application

1. **Start Backend** (Terminal 1)
```bash
cd server
npm start
```
Backend runs on `http://localhost:5555`

2. **Start Frontend** (Terminal 2)
```bash
npm start
```
Frontend runs on `http://localhost:3000`

## How It Works

1. User visits the Premium LMS Course page
2. Clicks on a PayPal payment button
3. Backend creates a PayPal order ($100 USD)
4. User completes payment via PayPal
5. Backend captures the payment
6. Frontend unlocks premium content

## API Endpoints

- `POST /api/orders` - Create a new PayPal order
- `POST /api/orders/:orderID/capture` - Capture payment after approval

## Tech Stack

**Backend:**
- Node.js + Express
- PayPal Checkout Server SDK
- CORS enabled

**Frontend:**
- React 19
- @paypal/react-paypal-js

## Project Structure
```
payment/
├── server/              # Backend API
│   ├── index.js        # Express server + PayPal integration
│   └── package.json
├── src/
│   ├── components/
│   │   └── PayPalCheckout.js    # PayPal button component
│   ├── pages/
│   │   └── PremiumContent.js    # Premium course page
│   └── App.js
└── package.json
```

## Testing

Use PayPal Sandbox test accounts to simulate payments without real money:
1. Create test accounts in [PayPal Sandbox](https://developer.paypal.com/dashboard/accounts)
2. Use test buyer account to complete payments
3. Verify transactions in PayPal Sandbox dashboard

## Next Steps

- [ ] Add database to persist payment records
- [ ] Implement user authentication
- [ ] Add webhook handling for payment notifications
- [ ] Switch to Live environment for production
- [ ] Add comprehensive error handling

## License
MIT
