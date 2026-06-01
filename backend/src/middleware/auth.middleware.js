const jwt = require('jsonwebtoken');
const { User } = require('../models');
const { AppError } = require('../utils/errors');

// ─── Verify JWT ───────────────────────────────────────────────────────────────
exports.authenticate = async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.accessToken) {
    token = req.cookies.accessToken;
  }

  if (!token) throw new AppError('Authentication required', 401);

  const decoded = jwt.verify(token, process.env.JWT_SECRET);
  const user = await User.findByPk(decoded.id, {
    attributes: ['id', 'name', 'email', 'role', 'is_verified'],
  });

  if (!user) throw new AppError('User no longer exists', 401);

  req.user = user;
  next();
};

// ─── Optional Auth (public routes that benefit from user context) ─────────────
exports.optionalAuth = async (req, res, next) => {
  try {
    let token;
    if (req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findByPk(decoded.id, {
        attributes: ['id', 'name', 'email', 'role'],
      });
      if (user) req.user = user;
    }
  } catch {
    // Silently ignore auth errors for optional auth
  }
  next();
};

// ─── Role Guard ───────────────────────────────────────────────────────────────
exports.requireRole = (...roles) => (req, res, next) => {
  if (!req.user) throw new AppError('Authentication required', 401);
  if (!roles.includes(req.user.role)) {
    throw new AppError('Insufficient permissions', 403);
  }
  next();
};

// Convenience role guards
exports.requireAdmin = exports.requireRole('admin');
exports.requireStaff = exports.requireRole('admin', 'staff');
