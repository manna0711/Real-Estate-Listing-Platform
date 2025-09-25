
const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/AdminController');
const { authenticate, authorize } = require('../middlewares/auth');

// Admin only: render properties management EJS page
router.get(
    '/properties-management',
    authenticate,
    authorize('manage_properties'),
    AdminController.renderPropertiesPage
);

// Admin only: update user role
router.patch(
    '/users/:userId/role',
    authenticate,
    authorize('manage_users'),
    AdminController.updateUserRole
);

// Admin only: reject user role
router.patch(
    '/users/:userId/role/reject',
    authenticate,
    authorize('manage_users'),
    AdminController.rejectAgentPromotion
);

// Admin only: block user
router.patch(
    '/users/:userId/block',
    authenticate,
    authorize('manage_users'),
    AdminController.blockUser
);

// Admin only: unblock user
router.patch(
    '/users/:userId/unblock',
    authenticate,
    authorize('manage_users'),
    AdminController.unblockUser
);

// Delete user (admin only)
router.delete(
    '/users/:userId',
    authenticate,
    authorize('manage_users'),
    AdminController.deleteUser
);

// Admin only: list all users
router.get(
    '/users',
    authenticate,
    authorize('manage_users'),
    AdminController.listUsers
);

// Admin only: get all properties (MISSING ENDPOINT ADDED)
router.get(
    '/properties',
    authenticate,
    authorize('manage_properties'),
    AdminController.getAllProperties
);

// Admin only: approve property
router.patch(
    '/properties/:propertyId/approve',
    authenticate,
    authorize('manage_properties'),
    AdminController.approveProperty
);

// Admin only: reject property
router.patch(
    '/properties/:propertyId/reject',
    authenticate,
    authorize('manage_properties'),
    AdminController.rejectProperty
);

// Delete property (admin only)
router.delete(
    '/properties/:propertyId',
    authenticate,
    authorize('manage_properties'),
    AdminController.deleteProperty
);

module.exports = router;