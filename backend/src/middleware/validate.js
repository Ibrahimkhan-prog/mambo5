const { body, validationResult } = require('express-validator');
const { AppError } = require('../utils/errors');

// Run validation and throw on errors
const validate = (validations) => async (req, res, next) => {
  await Promise.all(validations.map(v => v.run(req)));
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const messages = errors.array().map(e => e.msg).join(', ');
    throw new AppError(messages, 422);
  }
  next();
};

// Auth validators
exports.validateRegister = validate([
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
  body('phone').optional().isMobilePhone('any').withMessage('Invalid phone number'),
]);

exports.validateLogin = validate([
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required'),
]);

exports.validateForgotPassword = validate([
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
]);

exports.validateResetPassword = validate([
  body('token').notEmpty().withMessage('Reset token is required'),
  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 characters'),
]);

// Order validators
exports.validateOrder = validate([
  body('items').isArray({ min: 1 }).withMessage('Order must have at least one item'),
  body('items.*.menu_item_id').notEmpty().withMessage('Each item must have a menu_item_id'),
  body('items.*.quantity').isInt({ min: 1 }).withMessage('Quantity must be at least 1'),
  body('type').isIn(['delivery', 'pickup']).withMessage('Order type must be delivery or pickup'),
  body('customer_name').trim().notEmpty().withMessage('Customer name is required'),
  body('customer_email').optional({ checkFalsy: true }).isEmail().withMessage('Valid email is required'),
  body('customer_phone').notEmpty().withMessage('Phone number is required'),
]);
