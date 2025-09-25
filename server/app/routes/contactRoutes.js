const express = require('express');
const router = express.Router();
const ContactController = require('../controllers/ContactController');
const { authenticate, authorize } = require('../middlewares/auth');
const validate = require('../middlewares/validate');
const { contactSchema } = require('../validations/contactValidation');

// Only buyers can contact agents
router.post(
    '/',
    authenticate,
    authorize('contact_agent'),
    validate(contactSchema),
    ContactController.submitContact
);

module.exports = router;