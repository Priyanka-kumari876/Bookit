const express = require('express');
const router = express.Router();
const Promo = require('../models/Promo');

// POST /api/promo/validate
router.post('/validate', async (req, res) => {
  try {
    const { code, total } = req.body;
    if (!code) return res.status(400).json({ valid: false, message: 'No code provided' });

    const promo = await Promo.findOne({ code: code.toUpperCase(), active: true });
    if (!promo) return res.json({ valid: false, message: 'Invalid code' });

    if (promo.expiresAt && promo.expiresAt < new Date()) {
      return res.json({ valid: false, message: 'Promo expired' });
    }

    let discount = 0;
    if (promo.type === 'percent') discount = (promo.value / 100) * total;
    else discount = promo.value;

    const final = Math.max(0, total - discount);
    res.json({ valid: true, discount, final, promo: { code: promo.code, type: promo.type, value: promo.value } });
  } catch (err) {
    res.status(500).json({ valid: false, message: err.message });
  }
});

module.exports = router;
