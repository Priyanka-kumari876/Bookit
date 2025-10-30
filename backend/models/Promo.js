const mongoose = require('mongoose');

const PromoSchema = new mongoose.Schema({
  code: { type: String, required: true, uppercase: true, unique: true },
  type: { type: String, enum: ['percent', 'flat'], default: 'percent' },
  value: { type: Number, required: true },
  expiresAt: Date,
  active: { type: Boolean, default: true }
});

module.exports = mongoose.model('Promo', PromoSchema);
