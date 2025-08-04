// notification-service.js
const { connect } = require('./rabbitmq');

async function startNotificationListener() {
  try {
    const { channel } = await connect();
    const queue = 'order_notifications';
    await channel.assertQueue(queue, { durable: false });
    console.log(`Notification Service is waiting for messages in queue: ${queue}`);
    
    channel.consume(queue, (msg) => {
      if (msg !== null) {
        const orderData = JSON.parse(msg.content.toString());
        console.log('Received Order Notification:', orderData);
        channel.ack(msg);
      }
    });
  } catch (error) {
    console.error('Error in Notification Service:', error);
  }
}

startNotificationListener();
