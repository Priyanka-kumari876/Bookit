const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  experienceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Experience', required: true },
  experienceTitle: String,
  name: { type: String, required: true },
  email: { type: String, required: true },
  date: { type: String, required: true },
  time: String,
  pricePaid: Number,
  promoCode: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', BookingSchema);
