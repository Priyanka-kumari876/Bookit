const express = require('express');
const router = express.Router();
const Experience = require('../models/Experience');

// GET /api/experiences - list all
router.get('/', async (req, res) => {
  try {
    const list = await Experience.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/experiences/:id - single
router.get('/:id', async (req, res) => {
  try {
    const exp = await Experience.findById(req.params.id);
    if (!exp) return res.status(404).json({ error: 'Not found' });
    res.json(exp);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/experiences - create (admin use)
router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const exp = new Experience(data);
    await exp.save();
    res.status(201).json(exp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/experiences/:id - delete experience
router.delete('/:id', async (req, res) => {
  try {
    const ex = await Experience.findByIdAndDelete(req.params.id);
    if (!ex) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true, deletedId: req.params.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
