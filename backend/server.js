require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const webhookRoutes = require('./routes/webhooks');
const hotelWebhookRoutes = require('./routes/hotelWebhooks');
const botRoutes = require('./routes/bots');

const app = express();
const PORT = process.env.PORT || 3002;

app.use(cors());
app.use(bodyParser.json());

app.get('/', (req, res) => {
  res.send('AI Receptionist Backend is running.');
});

// Use the webhook routes
app.use('/api', webhookRoutes);

// Use the hotel webhook routes
app.use('/api/hotel', hotelWebhookRoutes);

// Use the bot management routes
app.use('/api/bots', botRoutes);

// Add call logs endpoint
app.get('/api/call-logs', (req, res) => {
  const { callLogs } = require('./data/mockDatabase');
  res.json(callLogs);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
