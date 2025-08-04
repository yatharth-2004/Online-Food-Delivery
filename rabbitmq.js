const amqp = require('amqplib');
const RABBITMQ_URL = 'amqp://localhost';

async function connect() {
  try {
    const connection = await amqp.connect(RABBITMQ_URL);
    const channel = await connection.createChannel();
    console.log('Connected to RabbitMQ');
    return { connection, channel };
  } catch (error) {
    console.error('RabbitMQ connection error:', error);
    throw error;
  }
}

module.exports = { connect };

