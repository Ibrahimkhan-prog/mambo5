const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { authLimiter } = require('../middleware/rateLimiter');
const { validateRegister, validateLogin, validateForgotPassword, validateResetPassword } = require('../middleware/validate');

router.post('/register',        authLimiter, validateRegister,       authController.register);
router.post('/login',           authLimiter, validateLogin,          authController.login);
router.post('/logout',                                               authController.logout);
router.post('/refresh',                                              authController.refreshToken);
router.get ('/me',              authenticate,                        authController.getMe);
router.put ('/profile',         authenticate,                        authController.updateProfile);
router.get ('/verify-email/:token',                                  authController.verifyEmail);
router.post('/forgot-password', authLimiter, validateForgotPassword, authController.forgotPassword);
router.post('/reset-password',               validateResetPassword,  authController.resetPassword);
router.post('/change-password', authenticate,                        authController.changePassword);

module.exports = router;
