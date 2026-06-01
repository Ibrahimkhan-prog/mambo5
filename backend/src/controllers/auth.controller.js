const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const { v4: uuidv4 } = require('uuid');
const { User } = require('../models');
const emailService = require('../services/emailService');
const logger = require('../utils/logger');
const { AppError } = require('../utils/errors');

// ─── Generate Tokens ──────────────────────────────────────────────────────────
const generateTokens = (userId, role) => {
  const accessToken = jwt.sign(
    { id: userId, role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
  const refreshToken = jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '30d' }
  );
  return { accessToken, refreshToken };
};

const setRefreshTokenCookie = (res, token) => {
  res.cookie('refreshToken', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  });
};

// ─── Register ─────────────────────────────────────────────────────────────────
exports.register = async (req, res) => {
  const { name, email, password, phone } = req.body;

  const existing = await User.findOne({ where: { email: email.toLowerCase() } });
  if (existing) throw new AppError('Email already registered', 409);

  const password_hash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
  const verification_token = crypto.randomBytes(32).toString('hex');

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase(),
    password_hash,
    phone,
    verification_token,
  });

  // Send verification email (non-blocking)
  emailService.sendVerificationEmail(user.email, user.name, verification_token)
    .catch(err => logger.error('Failed to send verification email:', err));

  const { accessToken, refreshToken } = generateTokens(user.id, user.role);
  setRefreshTokenCookie(res, refreshToken);

  res.status(201).json({
    success: true,
    message: 'Registration successful! Please verify your email.',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_verified: user.is_verified,
      },
      accessToken,
    },
  });
};

// ─── Login ────────────────────────────────────────────────────────────────────
exports.login = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ where: { email: email.toLowerCase() } });
  if (!user) throw new AppError('Invalid email or password', 401);

  const isMatch = await bcrypt.compare(password, user.password_hash);
  if (!isMatch) throw new AppError('Invalid email or password', 401);

  await user.update({ last_login: new Date() });

  const { accessToken, refreshToken } = generateTokens(user.id, user.role);
  setRefreshTokenCookie(res, refreshToken);

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        is_verified: user.is_verified,
        phone: user.phone,
        address: user.address,
        avatar_url: user.avatar_url,
      },
      accessToken,
    },
  });
};

// ─── Logout ───────────────────────────────────────────────────────────────────
exports.logout = async (req, res) => {
  res.clearCookie('refreshToken');
  res.json({ success: true, message: 'Logged out successfully' });
};

// ─── Refresh Token ────────────────────────────────────────────────────────────
exports.refreshToken = async (req, res) => {
  const token = req.cookies.refreshToken;
  if (!token) throw new AppError('No refresh token', 401);

  const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
  const user = await User.findByPk(decoded.id);
  if (!user) throw new AppError('User not found', 401);

  const { accessToken, refreshToken } = generateTokens(user.id, user.role);
  setRefreshTokenCookie(res, refreshToken);

  res.json({ success: true, data: { accessToken } });
};

// ─── Get Current User ─────────────────────────────────────────────────────────
exports.getMe = async (req, res) => {
  const user = await User.findByPk(req.user.id, {
    attributes: { exclude: ['password_hash', 'verification_token', 'reset_password_token', 'reset_password_expires'] },
  });
  res.json({ success: true, data: { user } });
};

// ─── Update Profile ───────────────────────────────────────────────────────────
exports.updateProfile = async (req, res) => {
  const { name, phone, address } = req.body;
  const user = await User.findByPk(req.user.id);

  await user.update({ name: name?.trim() || user.name, phone, address });
  res.json({ success: true, message: 'Profile updated', data: { user: { id: user.id, name: user.name, email: user.email, phone: user.phone, address: user.address } } });
};

// ─── Verify Email ─────────────────────────────────────────────────────────────
exports.verifyEmail = async (req, res) => {
  const { token } = req.params;
  const user = await User.findOne({ where: { verification_token: token } });
  if (!user) throw new AppError('Invalid or expired verification token', 400);

  await user.update({ is_verified: true, verification_token: null });
  res.json({ success: true, message: 'Email verified successfully! You can now login.' });
};

// ─── Forgot Password ──────────────────────────────────────────────────────────
exports.forgotPassword = async (req, res) => {
  const { email } = req.body;
  const user = await User.findOne({ where: { email: email.toLowerCase() } });

  // Always return success to prevent email enumeration
  if (user) {
    const resetToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(resetToken).digest('hex');

    await user.update({
      reset_password_token: hashedToken,
      reset_password_expires: new Date(Date.now() + 60 * 60 * 1000), // 1 hour
    });

    emailService.sendPasswordResetEmail(user.email, user.name, resetToken)
      .catch(err => logger.error('Failed to send reset email:', err));
  }

  res.json({ success: true, message: 'If an account with that email exists, a password reset link has been sent.' });
};

// ─── Reset Password ───────────────────────────────────────────────────────────
exports.resetPassword = async (req, res) => {
  const { token, password } = req.body;
  const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

  const user = await User.findOne({
    where: {
      reset_password_token: hashedToken,
    },
  });

  if (!user || !user.reset_password_expires || user.reset_password_expires < new Date()) {
    throw new AppError('Invalid or expired reset token', 400);
  }

  const password_hash = await bcrypt.hash(password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
  await user.update({
    password_hash,
    reset_password_token: null,
    reset_password_expires: null,
  });

  res.json({ success: true, message: 'Password reset successfully! You can now login.' });
};

// ─── Change Password ──────────────────────────────────────────────────────────
exports.changePassword = async (req, res) => {
  const { current_password, new_password } = req.body;
  const user = await User.findByPk(req.user.id);

  const isMatch = await bcrypt.compare(current_password, user.password_hash);
  if (!isMatch) throw new AppError('Current password is incorrect', 401);

  const password_hash = await bcrypt.hash(new_password, parseInt(process.env.BCRYPT_ROUNDS) || 12);
  await user.update({ password_hash });

  res.json({ success: true, message: 'Password changed successfully' });
};
