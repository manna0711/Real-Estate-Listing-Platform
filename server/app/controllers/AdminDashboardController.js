// Admin dashboard controller

const User = require('../models/User');
const Property = require('../models/Property');
const ContactSubmission = require('../models/ContactSubmission');

class AdminDashboardController {

    async getAdminDashboard(req, res) {
        try {
            // Admin profile info
            const admin = await User.findById(req.user._id).select('name email profileImage role');
            let profile = {
                name: admin.name,
                email: admin.email,
                role: admin.role,
                profileImage: admin.profileImage
                    ? admin.profileImage
                    : admin.name.charAt(0).toUpperCase()
            };

            // All users (excluding password)
            const users = await User.find().select('-password');

            // All properties (with agent info)
            const properties = await Property.find()
                .populate('listedBy', 'name email role')
                .sort({ createdAt: -1 });

            // Recent activity feed (last 10 events)
            const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5).select('name email role createdAt');
            const recentProperties = await Property.find().sort({ createdAt: -1 }).limit(5).populate('listedBy', 'name email');
            const recentRequests = await ContactSubmission.find().sort({ createdAt: -1 }).limit(5).populate('property').populate('agent', 'name email');

            // Pending approvals
            const pendingProperties = await Property.find({ approvalStatus: 'pending' }).populate('listedBy', 'name email');
            const pendingUsers = []; // If you want to implement user approval in future

            // Agent promotion requests (buyers who requested agent role)
            const agentRequests = await User.find({ agentRequest: true, role: 'buyer' }).select('-password');

            // Stats
            const totalUsers = await User.countDocuments();
            const totalAgents = await User.countDocuments({ role: 'agent' });
            const totalBuyers = await User.countDocuments({ role: 'buyer' });
            const totalProperties = await Property.countDocuments();
            const pendingPropertiesCount = await Property.countDocuments({ approvalStatus: 'pending' });
            const approvedProperties = await Property.countDocuments({ approvalStatus: 'approved' });
            const rejectedProperties = await Property.countDocuments({ approvalStatus: 'rejected' });

            res.json({
                profile,
                stats: {
                    totalUsers,
                    totalAgents,
                    totalBuyers,
                    totalProperties,
                    pendingProperties: pendingPropertiesCount,
                    approvedProperties,
                    rejectedProperties
                },
                users,
                properties,
                recentActivity: {
                    recentUsers,
                    recentProperties,
                    recentRequests
                },
                pendingApprovals: {
                    properties: pendingProperties,
                    users: pendingUsers,
                    agentRequests // <-- Added agent promotion requests here
                }
            });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Export users as CSV
    async exportUsersCSV(req, res) {
        try {
            const users = await User.find().select('-password');
            let csv = 'Name,Email,Role,Blocked,CreatedAt\n';
            users.forEach(u => {
                csv += `${u.name},${u.email},${u.role},${u.isBlocked},${u.createdAt.toISOString()}\n`;
            });
            res.header('Content-Type', 'text/csv');
            res.attachment('users.csv');
            return res.send(csv);
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Export properties as CSV
    async exportPropertiesCSV(req, res) {
        try {
            const properties = await Property.find().populate('listedBy', 'name email');
            let csv = 'Title,Type,ListingType,Price,Location,Agent,ApprovalStatus,CreatedAt\n';
            properties.forEach(p => {
                csv += `${p.title},${p.type},${p.listingType},${p.price},${p.location},${p.listedBy ? p.listedBy.name : ''},${p.approvalStatus},${p.createdAt.toISOString()}\n`;
            });
            res.header('Content-Type', 'text/csv');
            res.attachment('properties.csv');
            return res.send(csv);
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
}
module.exports = new AdminDashboardController();