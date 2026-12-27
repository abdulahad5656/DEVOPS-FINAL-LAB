const express = require('express');
const client = require('prom-client');

const app = express();
app.use(express.json());

// Collect default Node.js and process metrics for Prometheus
client.collectDefaultMetrics();

// GET /health - check if the application is running
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Application is running' });
});

// GET /metrics - expose Prometheus metrics
app.get('/metrics', async (req, res) => {
  try {
    res.set('Content-Type', client.register.contentType);
    res.end(await client.register.metrics());
  } catch (error) {
    res.status(500).json({ error: 'Failed to collect metrics.' });
  }
});

// POST /stock - calculate remaining stock (quantity - sold)
app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};

  // Check for missing input
  if (quantity === undefined || sold === undefined) {
    return res.status(400).json({
      error: 'Both quantity and sold are required.',
    });
  }

  // Validate both are non-negative integers
  if (
    !Number.isInteger(quantity) ||
    !Number.isInteger(sold) ||
    quantity < 0 ||
    sold < 0
  ) {
    return res.status(400).json({
      error: 'quantity and sold must be non-negative integers.',
    });
  }

  // Check that sold does not exceed quantity
  if (sold > quantity) {
    return res.status(400).json({
      error: 'sold cannot exceed quantity.',
    });
  }

  const remaining = quantity - sold;
  return res.status(200).json({ quantity, sold, remaining });
});

module.exports = app;
