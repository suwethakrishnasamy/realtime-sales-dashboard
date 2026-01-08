const express = require('express');
const router = express.Router();
const Order = require('../models/Order');
const { auth } = require('../middleware/auth');

// POST /orders - Create new order
router.post('/', auth, async (req, res) => {
  try {
    const { userId, product, amount, status } = req.body;

    // Validate input
    if (!userId || !product || !amount) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const order = new Order({
      userId,
      product,
      amount,
      status: status || 'pending'
    });

    await order.save();

    // Emit real-time event
    req.app.get('io').emit('newOrder', order);

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      order
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// GET /orders - Get all orders (for testing)
router.get('/', auth, async (req, res) => {
  try {
    const orders = await Order.find().populate('userId', 'username');
    res.json({ success: true, orders });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;