const express = require("express");
const Medicine = require("../models/Medicine");
const router = express.Router();

// Get all medicines
router.get("/", async (req, res) => {
  try {
    const medicines = await Medicine.find();
    res.json(medicines);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//  Add new medicine
router.post("/", async (req, res) => {
  try {
    const { name } = req.body;
    const newMedicine = new Medicine({ name });
    await newMedicine.save();
    res.json(newMedicine);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update medicine
router.put("/:id", async (req, res) => {
  try {
    const updated = await Medicine.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true }
    );
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

//  Delete medicine
router.delete("/:id", async (req, res) => {
  try {
    await Medicine.findByIdAndDelete(req.params.id);
    res.json({ message: "Medicine deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
