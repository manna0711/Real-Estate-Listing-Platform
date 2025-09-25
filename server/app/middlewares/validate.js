module.exports = (schema) => (req, res, next) => {
    const { error } = schema.validate(req.body);
    if (error) {
        // If admin login route, render login page with error
        if (req.originalUrl === '/admin/login') {
            return res.render('login', { title: 'Login Page', error: error.details[0].message });
        }
        // Otherwise, return JSON error
        return res.status(400).json({ message: error.details[0].message });
    }
    next();
};