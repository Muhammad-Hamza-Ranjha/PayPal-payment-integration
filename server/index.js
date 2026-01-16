require('dotenv').config();
const express = require('express');
const cors = require('cors');
const paypal = require('@paypal/checkout-server-sdk');

const app = express();
const PORT = process.env.PORT || 5555;

// Middleware
app.use(cors());
app.use(express.json());

// PayPal Configuration
const clientId = process.env.PAYPAL_CLIENT_ID;
const clientSecret = process.env.PAYPAL_CLIENT_SECRET;

const isMockMode = !clientId || !clientSecret;

if (isMockMode) {
  console.log('--- WARNING: PayPal credentials missing. Running in MOCK MODE. ---');
} else {
  console.log('--- PayPal Credentials found. Running in LIVE SDK MODE. ---');
}

const environment = new paypal.core.SandboxEnvironment(
  clientId || 'MOCK_ID',
  clientSecret || 'MOCK_SECRET'
);
const client = new paypal.core.PayPalHttpClient(environment);

// Routes
app.get('/', (req, res) => {
  res.send(`PayPal Integration Server Running (${isMockMode ? 'MOCK MODE' : 'LIVE SDK MODE'})`);
});

// Create Order
app.post('/api/orders', async (req, res) => {
  if (isMockMode) {
    console.log('--- MOCK MODE: Generating fake order ID ---');
    return res.json({ id: 'MOCK_ORDER_' + Date.now(), isMock: true });
  }

  const request = new paypal.orders.OrdersCreateRequest();
  request.prefer("return=representation");
  request.requestBody({
    intent: 'CAPTURE',
    purchase_units: [{
      amount: {
        currency_code: 'USD',
        value: '100.00'
      }
    }]
  });

  try {
    const order = await client.execute(request);
    res.json({ id: order.result.id });
  } catch (err) {
    console.error('PayPal Order Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// Capture Order
app.post('/api/orders/:orderID/capture', async (req, res) => {
  const orderID = req.params.orderID;

  if (orderID.startsWith('MOCK_ORDER_')) {
    console.log('--- MOCK MODE: Simulating payment capture ---');
    return res.json({
      status: 'COMPLETED',
      id: 'MOCK_CAPTURE_' + Date.now(),
      payer: { name: { given_name: 'Test User' } }
    });
  }

  const request = new paypal.orders.OrdersCaptureRequest(orderID);
  request.requestBody({});

  try {
    const capture = await client.execute(request);
    res.json(capture.result);
  } catch (err) {
    console.error('PayPal Capture Error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
