const User = require('../../models/User');
const Property = require('../../models/Property');
const ContactSubmission = require('../../models/ContactSubmission');

class AdminDashboardEJSController {
    // List all users (renders a user management page or returns JSON)

    async listUsers(req, res) {
        try {
            const users = await User.find();
            const success = req.session.success;
            const error = req.session.error;
            req.session.success = null;
            req.session.error = null;
            res.render('admin/users', { title: 'User Management', users, success, error });
        } catch (error) {
            console.log(error);
            res.status(500).render('error', { message: 'Server error loading users.' });
        }
    }

    // Block a user

    async blockUser(req, res) {
        try {
            const userId = req.params.userId;
            await User.findByIdAndUpdate(userId, { isBlocked: true });
            req.session.success = 'User blocked successfully!';
            res.redirect('/admin/users');
        } catch (error) {
            console.log(error);
            req.session.error = 'Failed to block user.';
            res.redirect('/admin/users');
        }
    }

    // Unblock a user

    async unblockUser(req, res) {
        try {
            const userId = req.params.userId;
            await User.findByIdAndUpdate(userId, { isBlocked: false });
            req.session.success = 'User unblocked successfully!';
            res.redirect('/admin/users');
        } catch (error) {
            console.log(error);
            req.session.error = 'Failed to unblock user.';
            res.redirect('/admin/users');
        }
    }

    // Delete a user

    async deleteUser(req, res) {
        try {
            const userId = req.params.userId;
            await User.findByIdAndDelete(userId);
            req.session.success = 'User deleted successfully!';
            res.redirect('/admin/users');
        } catch (error) {
            console.log(error);
            req.session.error = 'Failed to delete user.';
            res.redirect('/admin/users');
        }
    }
    async loginPage(req, res) {
        res.render('login', { title: "Login Page", error: null });
    }

    async login(req, res) {
        const bcrypt = require('bcryptjs');
        const { email, password } = req.body;
        const admin = await User.findOne({ email, role: 'admin' });
        if (!admin) {
            return res.render('login', { title: "Login Page", error: "Invalid credentials" });
        }
        const match = await bcrypt.compare(password, admin.password);
        if (!match) {
            return res.render('login', { title: "Login Page", error: "Invalid credentials" });
        }
        req.session.adminSession = admin._id; // Use a unique session property for admin
        res.redirect('/admin/dashboard');
    }

    async logout(req, res) {
        // Only remove adminSession property, keep other session data if needed
        if (req.session) {
            req.session.adminSession = null;
        }
        res.redirect('/admin/login');
    }

    async dashboardPage(req, res) {
        try {
            // Stats
            const totalUsers = await User.countDocuments();
            const totalAgents = await User.countDocuments({ role: 'agent' });
            const totalBuyers = await User.countDocuments({ role: 'buyer' });
            const totalProperties = await Property.countDocuments();
            const pendingProperties = await Property.countDocuments({ approvalStatus: 'pending' });
            const approvedProperties = await Property.countDocuments({ approvalStatus: 'approved' });
            const rejectedProperties = await Property.countDocuments({ approvalStatus: 'rejected' });

            // Recent activity
            const recentUsers = await User.find().sort({ createdAt: -1 }).limit(5);
            const recentProperties = await Property.find().sort({ createdAt: -1 }).limit(5);
            const recentRequests = await ContactSubmission.find().sort({ createdAt: -1 }).limit(5);

            // Pending approvals
            const pendingApprovals = {
                properties: await Property.find({ approvalStatus: 'pending' }).populate('listedBy', 'name'),
                agentRequests: await User.find({ agentRequest: true, role: 'buyer' }),
            };

            // All properties for management
            const properties = await Property.find().populate('listedBy', 'name');
            // All users for management
            const users = await User.find();

            const success = req.session.success;
            const error = req.session.error;
            req.session.success = null;
            req.session.error = null;

            // Pass detailed recent activity and agent requests for EJS
            await res.render('admin/dashboard', {
                title: "Admin Dashboard",
                stats: {
                    totalUsers,
                    totalAgents,
                    totalBuyers,
                    totalProperties,
                    pendingProperties,
                    approvedProperties,
                    rejectedProperties,
                },
                chartData: {
                    userBreakdown: [totalAgents, totalBuyers],
                    propertyBreakdown: [approvedProperties, pendingProperties, rejectedProperties],
                },
                recentUsers,
                recentProperties,
                agentRequests: pendingApprovals.agentRequests,
                pendingApprovals,
                properties,
                users,
                user: req.user, // if you want to show admin info
                success,
                error
            });
        } catch (error) {
            console.log(error);
            res.status(500).render('error', { message: 'Server error loading dashboard.' });
        }
    }

    // Render properties management page (EJS)
    async propertiesPage(req, res) {
        try {
            const properties = await Property.find().populate('listedBy', 'name email');
            res.render('admin/properties', {
                properties,
                user: req.user,
                success: req.session.success,
                error: req.session.error
            });
            req.session.success = null;
            req.session.error = null;
        } catch (error) {
            res.status(500).render('error', { message: 'Server error loading properties.' });
        }
    }

    // Render users management page (EJS)
    async usersPage(req, res) {
        try {
            const users = await User.find();
            res.render('admin/users', {
                users,
                user: req.user,
                success: req.session.success,
                error: req.session.error
            });
            req.session.success = null;
            req.session.error = null;
        } catch (error) {
            res.status(500).render('error', { message: 'Server error loading users.' });
        }
    }

    // Render approvals page (EJS)
    async approvalsPage(req, res) {
        try {
            const pendingProperties = await Property.find({ approvalStatus: 'pending' }).populate('listedBy', 'name');
            const agentRequests = await User.find({ agentRequest: true, role: 'buyer' });
            res.render('admin/approvals', {
                pendingProperties,
                agentRequests,
                user: req.user,
                success: req.session.success,
                error: req.session.error
            });
            req.session.success = null;
            req.session.error = null;
        } catch (error) {
            res.status(500).render('error', { message: 'Server error loading approvals.' });
        }
    }
}

module.exports = new AdminDashboardEJSController();