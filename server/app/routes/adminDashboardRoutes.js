const express = require('express');
const router = express.Router();
const AdminDashboardController = require('../controllers/AdminDashboardController');
const { authenticate, authorize } = require('../middlewares/auth');

// Dashboard main data
router.get(
    '/dashboard',
    authenticate,
    authorize('manage_users'),
    AdminDashboardController.getAdminDashboard
);

// Export users as CSV
router.get(
    '/export-users',
    authenticate,
    authorize('manage_users'),
    AdminDashboardController.exportUsersCSV
);

// Export properties as CSV
router.get(
    '/export-properties',
    authenticate,
    authorize('manage_properties'),
    AdminDashboardController.exportPropertiesCSV
);

module.exports = router;