const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Experience = require("../models/Experience");


router.post("/", async (req, res) => {
  try {
    const { experienceId, name, email, pricePaid } = req.body;

    if (!experienceId || !name || !email) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    // Try to find the experience if backend has data
    let exp = null;
    try {
      exp = await Experience.findById(experienceId);
    } catch {
      exp = null;
    }

    // If not found in DB, create a dummy experience entry
    if (!exp) {
      exp = {
        _id: experienceId,
        title: "Demo Experience",
        price: pricePaid || 1000,
      };
    }

    // Create a dummy booking record
    const booking = new Booking({
      experienceId,
      experienceTitle: exp.title,
      name,
      email,
      date: new Date().toISOString().split("T")[0], 
      time: "10:00 AM",
      pricePaid: exp.price,
      promoCode: "",
    });

    // Optional: save only if connected to MongoDB
    if (mongoose.connection.readyState === 1) {
      await booking.save();
    }

    return res.status(201).json({
      success: true,
      message: "Booking recorded (dummy mode)",
      booking,
    });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
