// payment-service.js
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Simulate a payment process
app.post('/pay', (req, res) => {
  const { orderId, amount, method } = req.body;
  if (!orderId || !amount || !method) {
    return res.status(400).json({ error: 'Missing required payment details.' });
  }
  
  // In a real system, integrate with a payment gateway.
  const paymentConfirmation = {
    orderId,
    amount,
    method,
    status: 'Payment Successful',
    transactionId: 'TXN' + Math.floor(Math.random() * 1000000)
  };
  
  res.json(paymentConfirmation);
});

const PORT = 3004;
app.listen(PORT, () => {
  console.log(`Payment Service is running on port ${PORT}`);
});
