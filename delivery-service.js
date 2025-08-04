// delivery-service.js
const express = require('express');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Array to store delivery records
let deliveries = [];

// Create a new delivery record
app.post('/delivery', (req, res) => {
  const { orderId, driver, estimatedTime } = req.body;
  if (!orderId || !driver || !estimatedTime) {
    return res.status(400).json({ error: 'Missing required delivery details.' });
  }
  
  const newDelivery = { orderId, driver, estimatedTime, status: 'Out for delivery' };
  deliveries.push(newDelivery);
  
  res.json(newDelivery);
});

// Retrieve delivery status for a given orderId
app.get('/delivery/:orderId', (req, res) => {
  const orderId = parseInt(req.params.orderId, 10);
  const delivery = deliveries.find(d => d.orderId === orderId);
  if (!delivery) return res.status(404).json({ error: 'Delivery not found.' });
  
  res.json(delivery);
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Delivery Service is running on port ${PORT}`);
});
