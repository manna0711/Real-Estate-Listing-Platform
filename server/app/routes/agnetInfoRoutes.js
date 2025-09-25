const express = require('express');
const router = express.Router();
const AgentInfoController = require('../controllers/AgentInfoController');

// Public route to get all agents info
router.get('/', AgentInfoController.getAllAgentsInfo);

module.exports = router;
