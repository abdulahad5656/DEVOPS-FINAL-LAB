const express = require('express');

const app = express();
app.use(express.json());

// GET /health - check if the application is running
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Application is running' });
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
