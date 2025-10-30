const mongoose = require('mongoose');

const SlotSchema = new mongoose.Schema({
  date: { type: String, required: true },
  time: { type: String, default: '' },
  capacity: { type: Number, default: 0 }
});

const ExperienceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  location: String,
  price: { type: Number, required: true },
  duration: String,
  images: [String],
  rating: { type: Number, default: 0 },
  slots: [SlotSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Experience', ExperienceSchema);
