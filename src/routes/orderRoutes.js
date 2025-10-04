const express = require("express");
const Order = require("../models/order");
const auth = require("../middleware/auth");

const router = express.Router();

// CREATE ORDER
router.post("/", auth, async (req, res) => {
  try {
    const { products, totalAmount } = req.body;

    const order = new Order({
      user: req.user,  // comes from auth middleware
      products,
      totalAmount,
    });

    await order.save();
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET USER ORDERS
router.get("/", auth, async (req, res) => {
  const orders = await Order.find({ user: req.user }).populate("products.product");
  res.json(orders);
});

module.exports = router;
