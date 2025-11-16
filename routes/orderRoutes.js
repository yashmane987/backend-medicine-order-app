const express = require("express");
const Order = require("../models/Order");
const router = express.Router();

// Save order
router.post("/", async (req, res) => {
  try {
    const order = new Order({ medicines: req.body.medicines });
    await order.save();
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
