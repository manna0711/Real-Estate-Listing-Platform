const express = require('express');
const router = express.Router();
const AdminDashboardEJSController = require('../../controllers/admin/AdminDashboardEJSController');
const validate = require('../../middlewares/validate');
const { loginSchema } = require('../../validations/adminValidation');

// Show login page
router.get('/login', AdminDashboardEJSController.loginPage);

// Handle login form with validation
router.post('/login', validate(loginSchema), AdminDashboardEJSController.login);

// Logout
router.get('/logout', AdminDashboardEJSController.logout);

module.exports = router;