const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/AuthController');
const profileImageUpload = require('../middlewares/profileImageUpload');
const validate = require('../middlewares/validate');
const {
    registerSchema,
    loginSchema,
    verifyEmailSchema,
    forgotPasswordSchema,
    resetPasswordSchema
} = require('../validations/authValidation');

router.post('/register', profileImageUpload.single('profileImage'), validate(registerSchema), AuthController.register);
router.post('/login', validate(loginSchema), AuthController.login);
router.post('/verify-email', validate(verifyEmailSchema), AuthController.verifyEmail);
router.post('/forgot-password', validate(forgotPasswordSchema), AuthController.forgotPassword);
router.post('/reset-password', validate(resetPasswordSchema), AuthController.resetPassword);

module.exports = router;