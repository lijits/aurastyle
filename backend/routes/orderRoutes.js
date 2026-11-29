const express = require('express');
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/orders
router.post('/', protect, async (req, res) => {
  try {
    const {
      orderId,
      customerName,
      deliveryAddress,
      eta,
      paymentMethod,
      items,
      fullOrderValue,
      payableToday,
      remainingBalance,
    } = req.body;

    if (!customerName || !deliveryAddress || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Customer name, address, and items are required' });
    }

    const order = await Order.create({
      orderId: orderId || `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      userId: req.user._id,
      customerName,
      deliveryAddress,
      eta: eta || 'Standard Delivery',
      paymentMethod: paymentMethod || 'UPI / Card',
      items,
      fullOrderValue: fullOrderValue || 0,
      payableToday: payableToday || 0,
      remainingBalance: remainingBalance || 0,
      status: 'Processing',
    });

    res.status(201).json(order);
  } catch (error) {
    res.status(400).json({ message: 'Failed to place order', error: error.message });
  }
});

// GET /api/orders/my-orders
router.get('/my-orders', protect, async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch orders', error: error.message });
  }
});

// GET /api/orders (Admin only)
router.get('/', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch all orders', error: error.message });
  }
});

// PATCH /api/orders/:id/status (Admin only)
router.patch('/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const { status } = req.body;
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Order not found' });
    }

    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update order status', error: error.message });
  }
});

module.exports = router;