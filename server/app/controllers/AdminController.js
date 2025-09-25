const User = require('../models/User');
const Property = require('../models/Property');

class AdminController {
    // Render EJS properties management page (admin only)
    async renderPropertiesPage(req, res) {
        try {
            const properties = await Property.find().populate('listedBy', 'name email');
            res.render('admin/properties', { properties, success: req.flash('success'), error: req.flash('error') });
        } catch (err) {
            req.flash('error', 'Server error');
            res.redirect('/admin/dashboard');
        }
    }

    // Update user role (admin only)
    async updateUserRole(req, res) {
        try {
            const { userId } = req.params;
            const { role } = req.body;
            if (!['buyer', 'agent', 'admin'].includes(role)) {
                return res.status(400).json({ message: 'Invalid role' });
            }
            const update = { role };
            let approvalMsg = 'Role updated';
            if (role === 'agent') {
                update.agentRequest = false; // Reset request if promoted
                approvalMsg = 'Agent promotion request approved. You are now an Agent.';
            }

            const user = await User.findByIdAndUpdate(
                userId,
                update,
                { new: true }
            );
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.json({ message: approvalMsg, user });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Reject user role
    async rejectAgentPromotion(req, res) {
        try {
            const { userId } = req.params;
            const user = await User.findById(userId);
            if (!user) return res.status(404).json({ message: 'User not found' });
            if (!user.agentRequest) return res.status(400).json({ message: 'No pending agent request' });

            user.agentRequest = false; // Reset request if rejected
            await user.save();

            res.json({ message: 'Agent promotion request rejected', user });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Block user (admin only)
    async blockUser(req, res) {
        try {
            const { userId } = req.params;
            const user = await User.findByIdAndUpdate(
                userId,
                { isBlocked: true },
                { new: true }
            );
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'User blocked', user });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Unblock user (admin only)
    async unblockUser(req, res) {
        try {
            const { userId } = req.params;
            const user = await User.findByIdAndUpdate(
                userId,
                { isBlocked: false },
                { new: true }
            );
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'User unblocked', user });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Delete user (admin only)
    async deleteUser(req, res) {
        try {
            const { userId } = req.params;
            const user = await User.findByIdAndDelete(userId);
            if (!user) return res.status(404).json({ message: 'User not found' });
            res.json({ message: 'User deleted', user });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // List all users (admin only)
    async listUsers(req, res) {
        try {
            const users = await User.find().select('-password'); // Exclude password
            res.json({ users });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Admin only: get all properties (MISSING FUNCTION ADDED)
    async getAllProperties(req, res) {
        try {
            const properties = await Property.find().populate('listedBy', 'name email');
            res.json({ properties });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Approve property (admin only)
    async approveProperty(req, res) {
        try {
            const { propertyId } = req.params;
            const property = await Property.findById(propertyId);
            if (!property) return res.status(404).json({ message: 'Property not found' });

            property.approvalStatus = 'approved';
            property.rejectionReason = '';
            await property.save();

            res.json({ message: 'Property approved', property });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Reject property (admin only)
    async rejectProperty(req, res) {
        try {
            const { propertyId } = req.params;
            const { reason } = req.body;
            const property = await Property.findById(propertyId);
            if (!property) return res.status(404).json({ message: 'Property not found' });

            property.approvalStatus = 'rejected';
            property.rejectionReason = reason || 'No reason provided';
            await property.save();

            res.json({ message: 'Property rejected', property });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Delete property (admin only)
    async deleteProperty(req, res) {
        try {
            const { propertyId } = req.params;
            const property = await Property.findByIdAndDelete(propertyId);
            if (!property) return res.status(404).json({ message: 'Property not found' });
            res.json({ message: 'Property deleted', property });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
}
module.exports = new AdminController();