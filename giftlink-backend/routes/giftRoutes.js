const express = require('express');
const router = express.Router();
const connectToDatabase = require('../models/db');

// GET /api/gifts - return all gifts
router.get('/', async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const gifts = await collection.find({}).toArray();
    res.json(gifts);
  } catch (e) {
    next(e);
  }
});

// GET /api/gifts/:id - return a single gift by its id
router.get('/:id', async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('gifts');
    const gift = await collection.findOne({ id: req.params.id });
    if (!gift) return res.status(404).json({ error: 'Gift not found' });
    res.json(gift);
  } catch (e) {
    next(e);
  }
});

module.exports = router;
