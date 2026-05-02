const express = require("express");
const router = express.Router();
const Bus = require("../models/Bus");

// Add sample buses
router.post("/", async (req, res) => {
  const bus = new Bus(req.body);
  await bus.save();
  res.json(bus);
});

// Get all buses
router.get("/", async (req, res) => {
  const buses = await Bus.find();
  res.json(buses);
});

module.exports = router;