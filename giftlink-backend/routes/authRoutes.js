const express = require('express');
const bcryptjs = require('bcryptjs');
const jwt = require('jsonwebtoken');
const router = express.Router();
const connectToDatabase = require('../models/db');

const JWT_SECRET = process.env.JWT_SECRET || 'giftlink_secret';

// POST /api/auth/register - register a new user
router.post('/register', async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('users');
    const existing = await collection.findOne({ email: req.body.email });
    if (existing) return res.status(409).json({ error: 'User already exists' });

    const hash = await bcryptjs.hash(req.body.password, 10);
    const result = await collection.insertOne({
      email: req.body.email,
      firstName: req.body.firstName,
      lastName: req.body.lastName,
      password: hash,
      createdAt: new Date(),
    });
    const authtoken = jwt.sign({ user: { id: result.insertedId } }, JWT_SECRET);
    res.json({ authtoken, email: req.body.email });
  } catch (e) {
    next(e);
  }
});

// POST /api/auth/login - authenticate an existing user
router.post('/login', async (req, res, next) => {
  try {
    const db = await connectToDatabase();
    const collection = db.collection('users');
    // call findOne to locate the current user in the database
    const user = await collection.findOne({ email: req.body.email });
    if (!user) return res.status(404).json({ error: 'User not found' });

    const match = await bcryptjs.compare(req.body.password, user.password);
    if (!match) return res.status(401).json({ error: 'Wrong password' });

    const authtoken = jwt.sign({ user: { id: user._id } }, JWT_SECRET);
    res.json({ authtoken, userName: user.firstName, userEmail: user.email });
  } catch (e) {
    next(e);
  }
});

module.exports = router;
