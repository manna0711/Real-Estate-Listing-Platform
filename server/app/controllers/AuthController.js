const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');


class AuthController {

    // Register new user with OTP email verification
    async register(req, res) {
        try {
            const { name, email, password, role } = req.body;
            const existing = await User.findOne({ email });
            if (existing) return res.status(400).json({ message: 'Email already registered' });

            const hashed = await bcrypt.hash(password, 10);

            // Generate OTP
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

            let profileImage = undefined;
            if (req.file) {
                profileImage = `uploads/profiles/${req.file.filename}`;
            }

            // If registering as agent, set agentRequest: true and role: 'buyer' until approved
            let userRole = role;
            let agentRequest = false;
            let registrationMsg = 'Registration successful. Please verify your email.';
            if (role === 'agent') {
                userRole = 'buyer';
                agentRequest = true;
                registrationMsg = 'Agent registration request sent. Please verify your email. Your request will be reviewed by admin.';
            }

            const user = new User({
                name,
                email,
                password: hashed,
                role: userRole || 'buyer',
                profileImage,
                otp,
                otpExpires,
                isVerified: false,
                agentRequest
            });
            await user.save();

            // Send OTP email
            await sendEmail(
                email,
                'Verify your email',
                `Your verification code is: ${otp}`
            );

            res.status(201).json({ message: registrationMsg });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Verify email with OTP
    async verifyEmail(req, res) {
        try {
            const { email, otp } = req.body;
            const user = await User.findOne({ email });
            if (!user) return res.status(404).json({ message: 'User not found' });
            if (user.isVerified) return res.status(400).json({ message: 'Already verified' });
            if (user.otp !== otp || user.otpExpires < Date.now()) {
                return res.status(400).json({ message: 'Invalid or expired OTP' });
            }
            user.isVerified = true;
            user.otp = undefined;
            user.otpExpires = undefined;
            await user.save();
            res.json({ message: 'Email verified successfully' });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Login (prevent login if not verified)
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const user = await User.findOne({ email });
            if (!user) return res.status(400).json({ message: 'Invalid credentials' });
            if (user.isBlocked) return res.status(403).json({ message: 'User is blocked' });
            if (!user.isVerified) return res.status(403).json({ message: 'Please verify your email first.' });

            const match = await bcrypt.compare(password, user.password);
            if (!match) return res.status(400).json({ message: 'Invalid credentials' });

            const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
            res.json({
                token,
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    profileImage: user.profileImage || null
                }
            });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Send OTP for password reset
    async forgotPassword(req, res) {
        try {
            const { email } = req.body;
            const user = await User.findOne({ email });
            if (!user) return res.status(404).json({ message: 'User not found' });

            // Generate OTP
            const otp = Math.floor(100000 + Math.random() * 900000).toString();
            const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

            user.otp = otp;
            user.otpExpires = otpExpires;
            await user.save();

            // Send OTP email
            await sendEmail(
                email,
                'Password Reset OTP',
                `Your password reset code is: ${otp}`
            );

            res.json({ message: 'OTP sent to your email.' });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };

    // Reset password with OTP
    async resetPassword(req, res) {
        try {
            const { email, otp, newPassword } = req.body;
            const user = await User.findOne({ email });
            if (!user) return res.status(404).json({ message: 'User not found' });
            if (user.otp !== otp || user.otpExpires < Date.now()) {
                return res.status(400).json({ message: 'Invalid or expired OTP' });
            }

            user.password = await bcrypt.hash(newPassword, 10);
            user.otp = undefined;
            user.otpExpires = undefined;
            await user.save();

            res.json({ message: 'Password reset successful.' });
        } catch (err) {
            res.status(500).json({ message: 'Server error' });
        }
    };
}


module.exports = new AuthController();