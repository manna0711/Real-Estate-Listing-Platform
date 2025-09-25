const express = require('express');
const router = express.Router();
const isAdmin = require('../../middlewares/isAdmin');
const ContactMessageController = require('../../controllers/ContactMessageController');

// EJS admin route for contact messages page
router.get('/contact-messages', isAdmin, ContactMessageController.renderContactMessagesPage);

module.exports = router;
