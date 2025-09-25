const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Public route to get all agents
router.get('/', async (req, res) => {
  try {
    const agents = await User.find({ role: 'agent' }).select('name email profileImage role');
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
