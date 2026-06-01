const express = require('express');
const router = express.Router();
const { Op } = require('sequelize');
const { authenticate, requireAdmin, requireStaff } = require('../middleware/auth.middleware');
const { User, MenuItem, Order, Coupon, Category, Payment } = require('../models');

// All admin routes require authentication + staff or admin role
router.use(authenticate, requireStaff);

// ─── Dashboard ────────────────────────────────────────────────────────────────
router.get('/dashboard', async (req, res) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [totalUsers, totalOrders, todayOrders, pendingOrders, totalMenuItems, todayRevenue, totalRevenue] = await Promise.all([
    User.count(),
    Order.count(),
    Order.count({ where: { created_at: { [Op.gte]: today } } }),
    Order.count({ where: { status: { [Op.in]: ['pending', 'confirmed', 'preparing'] } } }),
    MenuItem.count({ where: { is_available: true } }),
    Order.sum('total', { where: { payment_status: 'paid', created_at: { [Op.gte]: today } } }),
    Order.sum('total', { where: { payment_status: 'paid' } }),
  ]);

  res.json({
    success: true,
    data: {
      totalUsers, totalOrders, todayOrders, pendingOrders,
      totalMenuItems,
      todayRevenue: todayRevenue || 0,
      totalRevenue: totalRevenue || 0,
    },
  });
});

// ─── Users ────────────────────────────────────────────────────────────────────
router.get('/users', requireAdmin, async (req, res) => {
  const { page = 1, limit = 50, search } = req.query;
  const where = search
    ? { [Op.or]: [{ name: { [Op.like]: `%${search}%` } }, { email: { [Op.like]: `%${search}%` } }] }
    : {};
  const { count, rows: users } = await User.findAndCountAll({
    where,
    attributes: { exclude: ['password_hash', 'verification_token', 'reset_password_token', 'reset_password_expires'] },
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset: (parseInt(page) - 1) * parseInt(limit),
  });
  res.json({ success: true, data: { users, total: count } });
});

router.patch('/users/:id/role', requireAdmin, async (req, res) => {
  const user = await User.findByPk(req.params.id);
  if (!user) return res.status(404).json({ success: false, message: 'User not found' });
  await user.update({ role: req.body.role });
  res.json({ success: true, data: { user } });
});

// ─── Orders ───────────────────────────────────────────────────────────────────
router.get('/orders', async (req, res) => {
  const { status, type, page = 1, limit = 30, date } = req.query;
  const where = {};
  if (status) where.status = status;
  if (type) where.type = type;
  if (date) {
    const start = new Date(date);
    const end = new Date(date);
    end.setDate(end.getDate() + 1);
    where.created_at = { [Op.between]: [start, end] };
  }
  const { count, rows: orders } = await Order.findAndCountAll({
    where,
    include: [
      { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'], required: false },
    ],
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset: (parseInt(page) - 1) * parseInt(limit),
  });
  res.json({ success: true, data: { orders, total: count, page: parseInt(page), pages: Math.ceil(count / parseInt(limit)) } });
});

router.patch('/orders/:id/status', async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByPk(req.params.id);
  if (!order) return res.status(404).json({ success: false, message: 'Order not found' });
  await order.update({ status });
  res.json({ success: true, data: { order } });
});

// ─── Coupons ──────────────────────────────────────────────────────────────────
router.get('/coupons', async (req, res) => {
  const coupons = await Coupon.findAll({ order: [['created_at', 'DESC']] });
  res.json({ success: true, data: { coupons } });
});

router.post('/coupons', requireAdmin, async (req, res) => {
  const coupon = await Coupon.create({
    code: req.body.code?.toUpperCase().trim(),
    description: req.body.description,
    discount_type: req.body.discount_type,
    discount_value: parseFloat(req.body.discount_value),
    min_order_amount: parseFloat(req.body.min_order_amount || 0),
    max_discount: req.body.max_discount ? parseFloat(req.body.max_discount) : null,
    max_uses: req.body.max_uses ? parseInt(req.body.max_uses) : null,
    expires_at: req.body.expires_at || null,
    is_active: true,
  });
  res.status(201).json({ success: true, data: { coupon } });
});

router.patch('/coupons/:id', requireAdmin, async (req, res) => {
  const coupon = await Coupon.findByPk(req.params.id);
  if (!coupon) return res.status(404).json({ success: false, message: 'Coupon not found' });
  await coupon.update(req.body);
  res.json({ success: true, data: { coupon } });
});

router.delete('/coupons/:id', requireAdmin, async (req, res) => {
  const coupon = await Coupon.findByPk(req.params.id);
  if (!coupon) return res.status(404).json({ success: false, message: 'Coupon not found' });
  await coupon.destroy();
  res.json({ success: true, message: 'Coupon deleted' });
});

// ─── Analytics ────────────────────────────────────────────────────────────────
router.get('/analytics', requireAdmin, async (req, res) => {
  const { period = '7d' } = req.query;
  const days = period === '30d' ? 30 : period === '90d' ? 90 : 7;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [revenue, orderCount, deliveryCount, pickupCount, topItems] = await Promise.all([
    Order.sum('total', { where: { payment_status: 'paid', created_at: { [Op.gte]: since } } }),
    Order.count({ where: { created_at: { [Op.gte]: since } } }),
    Order.count({ where: { type: 'delivery', created_at: { [Op.gte]: since } } }),
    Order.count({ where: { type: 'pickup', created_at: { [Op.gte]: since } } }),
    MenuItem.findAll({ attributes: ['id', 'name', 'base_price'], limit: 5, order: [['display_order', 'ASC']] }),
  ]);

  res.json({
    success: true,
    data: {
      period, revenue: revenue || 0, orderCount, deliveryCount, pickupCount,
      avgOrderValue: orderCount ? ((revenue || 0) / orderCount).toFixed(2) : 0,
      topItems,
    },
  });
});

module.exports = router;
