import express from 'express';
import Product from '../models/Product.js';
import Order from '../models/Order.js';

const router = express.Router();

// GET /api/products — list products
router.get('/products', async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });
    res.json(products);
  } catch (e) {
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// POST /api/orders — create new order
router.post('/orders', async (req, res) => {
  try {
    const { name, phone, address, cartItems, totalPrice } = req.body;
    if (!name || !phone || !address || !Array.isArray(cartItems)) {
      return res.status(400).json({ error: 'Invalid payload' });
    }

    const order = await Order.create({ name, phone, address, cartItems, totalPrice });
    res.status(201).json(order);
  } catch (e) {
    res.status(500).json({ error: 'Failed to create order' });
  }
});

export default router;
