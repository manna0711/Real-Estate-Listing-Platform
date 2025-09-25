const express = require('express');
const router = express.Router();
const AdminDashboardEJSController = require('../../controllers/admin/AdminDashboardEJSController');
const isAdmin = require('../../middlewares/isAdmin');
const Property = require('../../models/Property');
const User = require('../../models/User');

// Approve property
router.post('/properties/:propertyId/approve', isAdmin, async (req, res) => {
	try {
		await Property.findByIdAndUpdate(req.params.propertyId, { approvalStatus: 'approved' });
		req.session.success = 'Property approved!';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/properties')) {
			res.redirect('/admin/properties');
		} else {
			res.redirect('/admin/approvals');
		}
	} catch (error) {
		req.session.error = 'Failed to approve property.';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/properties')) {
			res.redirect('/admin/properties');
		} else {
			res.redirect('/admin/approvals');
		}
	}
});

// Reject property
router.post('/properties/:propertyId/reject', isAdmin, async (req, res) => {
	try {
		await Property.findByIdAndUpdate(req.params.propertyId, { approvalStatus: 'rejected' });
		req.session.success = 'Property rejected.';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/properties')) {
			res.redirect('/admin/properties');
		} else {
			res.redirect('/admin/approvals');
		}
	} catch (error) {
		req.session.error = 'Failed to reject property.';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/properties')) {
			res.redirect('/admin/properties');
		} else {
			res.redirect('/admin/approvals');
		}
	}
});

// Approve agent promotion
router.post('/users/:userId/role', isAdmin, async (req, res) => {
	try {
		await User.findByIdAndUpdate(req.params.userId, { role: 'agent', agentRequest: false });
		req.session.success = 'Agent promotion approved!';
		// Redirect to users page if coming from users, else approvals
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/users')) {
			res.redirect('/admin/users');
		} else {
			res.redirect('/admin/approvals');
		}
	} catch (error) {
		req.session.error = 'Failed to approve agent.';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/users')) {
			res.redirect('/admin/users');
		} else {
			res.redirect('/admin/approvals');
		}
	}
});

// Reject agent promotion
router.post('/users/:userId/role/reject', isAdmin, async (req, res) => {
	try {
		await User.findByIdAndUpdate(req.params.userId, { agentRequest: false });
		req.session.success = 'Agent promotion rejected.';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/users')) {
			res.redirect('/admin/users');
		} else {
			res.redirect('/admin/approvals');
		}
	} catch (error) {
		req.session.error = 'Failed to reject agent.';
		const referer = req.get('referer') || '';
		if (referer.includes('/admin/users')) {
			res.redirect('/admin/users');
		} else {
			res.redirect('/admin/approvals');
		}
	}
});

// Admin approvals page (EJS)
router.get('/approvals', isAdmin, AdminDashboardEJSController.approvalsPage);


// Admin dashboard page (EJS)
router.get('/dashboard', isAdmin, AdminDashboardEJSController.dashboardPage);

// List all users (EJS DataTable page)
router.get('/users', isAdmin, AdminDashboardEJSController.usersPage);

const validate = require('../../middlewares/validate');
const { userIdSchema } = require('../../validations/adminValidation');

// Block user
router.post('/users/:userId/block', isAdmin, validate(userIdSchema), async (req, res) => {
	try {
		await User.findByIdAndUpdate(req.params.userId, { isBlocked: true });
		req.session.success = 'User blocked.';
		res.redirect('/admin/users');
	} catch (error) {
		req.session.error = 'Failed to block user.';
		res.redirect('/admin/users');
	}
});

// Unblock user
router.post('/users/:userId/unblock', isAdmin, validate(userIdSchema), async (req, res) => {
	try {
		await User.findByIdAndUpdate(req.params.userId, { isBlocked: false });
		req.session.success = 'User unblocked.';
		res.redirect('/admin/users');
	} catch (error) {
		req.session.error = 'Failed to unblock user.';
		res.redirect('/admin/users');
	}
});

// Delete user
router.post('/users/:userId/delete', isAdmin, validate(userIdSchema), async (req, res) => {
	try {
		await User.findByIdAndDelete(req.params.userId);
		req.session.success = 'User deleted.';
		res.redirect('/admin/users');
	} catch (error) {
		req.session.error = 'Failed to delete user.';
		res.redirect('/admin/users');
	}
});

// Properties management page (EJS DataTable page)
router.get('/properties', isAdmin, AdminDashboardEJSController.propertiesPage);

// Delete property
router.post('/properties/:propertyId/delete', isAdmin, async (req, res) => {
    try {
        await Property.findByIdAndDelete(req.params.propertyId);
        req.session.success = 'Property deleted.';
        res.redirect('/admin/properties');
    } catch (error) {
        req.session.error = 'Failed to delete property.';
        res.redirect('/admin/properties');
    }
});

module.exports = router;