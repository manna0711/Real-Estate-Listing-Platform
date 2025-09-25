const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const dbCon = require('./app/config/dbcon');

// Load env vars
dotenv.config();

// DB connection
dbCon();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EJS setup
app.set('view engine','ejs');
app.set('views','views')

// Serve static files for uploads and public assets
const path = require('path');
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));
app.use(express.static(path.join(__dirname, 'public'))); // <-- Add this line

// Root route renders admin login page
app.get('/', (req, res) => {
    res.render('login');
});

//API Routes

// Auth routes
const authRoutes = require('./app/routes/authRoutes');
app.use('/api/auth', authRoutes);

// Property search routes
const propertySearchRoutes = require('./app/routes/propertySearchRoutes');
app.use('/api/properties', propertySearchRoutes);
// Property routes
const propertyRoutes = require('./app/routes/propertyRoutes');
app.use('/api/properties', propertyRoutes);

// Admin routes
const adminRoutes = require('./app/routes/adminRoutes');
app.use('/api/admin', adminRoutes);

// Contact routes (property/agent contact)
const contactRoutes = require('./app/routes/contactRoutes');
app.use('/api/contact', contactRoutes);

// General contact message routes (Contact Us page & admin dashboard)
const contactMessageRoutes = require('./app/routes/contactMessageRoutes');
app.use('/api/admin/contact-message', contactMessageRoutes);

// Admin dashboard routes
const adminDashboardRoutes = require('./app/routes/adminDashboardRoutes');
app.use('/api/admin', adminDashboardRoutes);

// Agent dashboard routes
const agentRoutes = require('./app/routes/agentRoutes');
app.use('/api/agent', agentRoutes);

// Agents public info route
const agnetInfoRoutes = require('./app/routes/agnetInfoRoutes');
app.use('/api/agents', agnetInfoRoutes);

// Buyer dashboard routes
const buyerRoutes = require('./app/routes/buyerRoutes');
app.use('/api/buyer', buyerRoutes);


// Session middleware for EJS admin panel
const session = require('express-session');
app.use(session({ secret: 'yourSecret', resave: false, saveUninitialized: false }));

// EJS admin auth and dashboard routes
const adminAuthEJSRoutes = require('./app/routes/admin/adminAuthEJSRoutes');
app.use('/admin', adminAuthEJSRoutes);


const adminDashboardEJSRoutes = require('./app/routes/admin/adminDashboardEJSRoutes');
app.use('/admin', adminDashboardEJSRoutes);

// Contact messages EJS route for admin sidebar
const contactMessageEJSRoutes = require('./app/routes/admin/contactMessageEJSRoutes');
app.use('/admin', contactMessageEJSRoutes);


// Error handling middleware (placeholder)
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

// Server
const port = process.env.PORT || 3005;
app.listen(port, () => {
    console.log(`✅ server running on port ${port}`);
});