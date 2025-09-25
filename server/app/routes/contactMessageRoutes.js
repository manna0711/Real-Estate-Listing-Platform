// Sidebar compatibility: serve EJS page at /admin/contact-messages

const express = require('express');
const router = express.Router();
const ContactMessageController = require('../controllers/ContactMessageController');
const { authenticate } = require('../middlewares/auth');
const isAdmin = require('../middlewares/isAdmin');
// Add validation middleware if you have a schema for contact message


// Allow both authenticated and unauthenticated users to submit
router.post(
    '/',
    authenticate, // will attach req.user if logged in, else continue
    ContactMessageController.submitMessage
);

// Admin responds to a contact message
// You may want to add an 'authorize' middleware to restrict this to admins only
router.post(
    '/:id/respond',
    isAdmin,
    ContactMessageController.respondToMessage
);

// Admin view: render all contact messages
router.get(
    '/',
    isAdmin,
    ContactMessageController.renderContactMessagesPage
);

module.exports = router;
