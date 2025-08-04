// order-service.js
const express = require('express');
const bodyParser = require('body-parser');
const { connect } = require('./rabbitmq');

const app = express();
app.use(bodyParser.json());

let orderId = 1;
const orders = [];

// Endpoint to place an order
app.post('/order', async (req, res) => {
  const { restaurantId, items, customer } = req.body;
  if (!restaurantId || !items || !customer) {
    return res.status(400).json({ error: 'Missing required order details.' });
  }
  
  const newOrder = { id: orderId++, restaurantId, items, customer, status: 'Placed' };
  orders.push(newOrder);
  
  // Publish order notification via RabbitMQ
  try {
    const { channel } = await connect();
    const queue = 'order_notifications';
    await channel.assertQueue(queue, { durable: false });
    channel.sendToQueue(queue, Buffer.from(JSON.stringify(newOrder)));
    console.log(`Order placed and notification sent for order id ${newOrder.id}`);
  } catch (error) {
    console.error('Error sending RabbitMQ message:', error);
  }
  
  res.json(newOrder);
});

// Endpoint to get all orders
app.get('/orders', (req, res) => {
  res.json(orders);
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Order Service is running on port ${PORT}`);
});
