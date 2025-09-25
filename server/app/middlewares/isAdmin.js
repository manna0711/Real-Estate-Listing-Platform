// Admin check for admin dashboard in EJS

module.exports = function isAdmin(req, res, next) {
    if (req.session && req.session.adminSession) {
        return next();
    }
    res.redirect('/admin/login');
};