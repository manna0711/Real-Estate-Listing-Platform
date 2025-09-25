const User = require('../models/User');

// Controller to get all agents info
exports.getAllAgentsInfo = async (req, res) => {
  try {
    const agents = await User.find({ role: 'agent' }).select('name email profileImage role');
    res.json(agents);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};
