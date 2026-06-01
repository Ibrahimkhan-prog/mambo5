const { v4: uuidv4 } = require('uuid');
const { Op } = require('sequelize');
const { Order, OrderItem, MenuItem, MenuItemVariant, Coupon, User } = require('../models');
const emailService = require('../services/emailService');
const { AppError } = require('../utils/errors');
const logger = require('../utils/logger');

// ─── Generate Order Number ────────────────────────────────────────────────────
const generateOrderNumber = () => {
  const date = new Date();
  const dateStr = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(date.getDate()).padStart(2, '0')}`;
  const random = Math.floor(1000 + Math.random() * 9000);
  return `MB-${dateStr}-${random}`;
};

// ─── Create Order ─────────────────────────────────────────────────────────────
exports.createOrder = async (req, res) => {
  const {
    items,
    type, // delivery | pickup
    delivery_address,
    customer_name,
    customer_phone,
    customer_email,
    notes,
    coupon_code,
  } = req.body;

  if (!items?.length) throw new AppError('Order must have at least one item', 400);

  // Validate and price each item
  let subtotal = 0;
  const orderItemsData = [];

  for (const cartItem of items) {
    const menuItem = await MenuItem.findByPk(cartItem.menu_item_id, {
      include: [{ model: MenuItemVariant, as: 'variants' }],
    });

    if (!menuItem) throw new AppError(`Menu item not found: ${cartItem.menu_item_id}`, 404);
    if (!menuItem.is_available) throw new AppError(`${menuItem.name} is currently unavailable`, 400);

    // Determine price: variant price or base price
    let unitPrice = parseFloat(menuItem.base_price);
    if (cartItem.variant_id) {
      const variant = menuItem.variants.find(v => v.id === cartItem.variant_id);
      if (variant) unitPrice = parseFloat(variant.price);
    }

    // Add addon prices
    const addonTotal = (cartItem.selected_addons || []).reduce(
      (sum, a) => sum + parseFloat(a.price || 0), 0
    );
    unitPrice += addonTotal;

    const itemTotal = unitPrice * cartItem.quantity;
    subtotal += itemTotal;

    orderItemsData.push({
      menu_item_id: cartItem.menu_item_id,
      variant_id: cartItem.variant_id || null,
      quantity: cartItem.quantity,
      unit_price: unitPrice,
      total_price: itemTotal,
      selected_addons: cartItem.selected_addons || [],
      special_instructions: cartItem.special_instructions || '',
      item_snapshot: {
        name: menuItem.name,
        name_fr: menuItem.name_fr,
        image_url: menuItem.image_url,
      },
    });
  }

  // Delivery fee
  const FREE_DELIVERY_THRESHOLD = parseFloat(process.env.FREE_DELIVERY_THRESHOLD || 40);
  const DELIVERY_FEE = parseFloat(process.env.DELIVERY_FEE || 3.99);
  const deliveryFee = type === 'delivery' && subtotal < FREE_DELIVERY_THRESHOLD ? DELIVERY_FEE : 0;

  // Coupon discount
  let discount = 0;
  let validCoupon = null;
  if (coupon_code) {
    validCoupon = await Coupon.findOne({
      where: {
        code: coupon_code.toUpperCase(),
        is_active: true,
        [Op.or]: [
          { expires_at: null },
          { expires_at: { [Op.gt]: new Date() } },
        ],
        // Filtered post-query for max_uses check
      },
    });

    if (!validCoupon) throw new AppError('Invalid or expired coupon code', 400);
    if (validCoupon.max_uses && validCoupon.used_count >= validCoupon.max_uses) {
      throw new AppError('This coupon has reached its usage limit', 400);
    }
    if (subtotal < parseFloat(validCoupon.min_order_amount || 0)) {
      throw new AppError(`Minimum order amount for this coupon is $${validCoupon.min_order_amount}`, 400);
    }

    if (validCoupon.discount_type === 'percentage') {
      discount = (subtotal * parseFloat(validCoupon.discount_value)) / 100;
      if (validCoupon.max_discount) discount = Math.min(discount, parseFloat(validCoupon.max_discount));
    } else {
      discount = parseFloat(validCoupon.discount_value);
    }
  }

  // Tax (Quebec TPS + TVQ = 14.975%)
  const TAX_RATE = parseFloat(process.env.TAX_RATE_QC || 0.14975);
  const taxableAmount = subtotal + deliveryFee - discount;
  const tax = taxableAmount * TAX_RATE;
  const total = taxableAmount + tax;

  // Create order in DB
  const { payment_method = 'card' } = req.body;
  if (!['card', 'cash'].includes(payment_method)) {
    throw new AppError('Payment method must be card or cash', 400);
  }

  const order = await Order.create({
    user_id: req.user?.id || null,
    order_number: generateOrderNumber(),
    type,
    subtotal: subtotal.toFixed(2),
    tax: tax.toFixed(2),
    delivery_fee: deliveryFee.toFixed(2),
    discount: discount.toFixed(2),
    total: total.toFixed(2),
    coupon_code: coupon_code?.toUpperCase() || null,
    delivery_address: type === 'delivery' ? delivery_address : null,
    customer_name,
    customer_phone,
    customer_email,
    notes,
    estimated_time: type === 'delivery' ? 45 : 25,
    payment_method,
    payment_status: payment_method === 'cash' ? 'cash_on_delivery' : 'pending',
  });

  // Create order items
  await OrderItem.bulkCreate(
    orderItemsData.map(item => ({ ...item, order_id: order.id }))
  );

  // Increment coupon usage
  if (validCoupon) {
    await validCoupon.increment('used_count');
  }

  // Send confirmation email (non-blocking)
  if (customer_email) {
    emailService.sendOrderConfirmation(customer_email, customer_name, order)
      .catch(err => logger.error('Order email error:', err));
  }

  const fullOrder = await Order.findByPk(order.id, {
    include: [{ model: OrderItem, as: 'items' }],
  });

  res.status(201).json({
    success: true,
    message: 'Order placed successfully',
    data: { order: fullOrder },
  });
};

// ─── Get Order by ID ──────────────────────────────────────────────────────────
exports.getOrder = async (req, res) => {
  const order = await Order.findByPk(req.params.id, {
    include: [{ model: OrderItem, as: 'items' }],
  });

  if (!order) throw new AppError('Order not found', 404);

  // Allow access if user owns the order or is admin
  if (req.user && order.user_id && order.user_id !== req.user.id && req.user.role !== 'admin') {
    throw new AppError('Access denied', 403);
  }

  res.json({ success: true, data: { order } });
};

// ─── Get My Orders ────────────────────────────────────────────────────────────
exports.getMyOrders = async (req, res) => {
  const { page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const { count, rows: orders } = await Order.findAndCountAll({
    where: { user_id: req.user.id },
    include: [{ model: OrderItem, as: 'items' }],
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset,
  });

  res.json({
    success: true,
    data: {
      orders,
      pagination: { total: count, page: parseInt(page), pages: Math.ceil(count / parseInt(limit)) },
    },
  });
};

// ─── Admin: Get All Orders ────────────────────────────────────────────────────
exports.getAllOrders = async (req, res) => {
  const { status, type, page = 1, limit = 20, date } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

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
      { model: OrderItem, as: 'items' },
      { model: User, as: 'user', attributes: ['id', 'name', 'email', 'phone'] },
    ],
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset,
  });

  res.json({
    success: true,
    data: { orders, pagination: { total: count, page: parseInt(page), pages: Math.ceil(count / parseInt(limit)) } },
  });
};

// ─── Update Order Status ──────────────────────────────────────────────────────
exports.updateOrderStatus = async (req, res) => {
  const { status } = req.body;
  const order = await Order.findByPk(req.params.id);
  if (!order) throw new AppError('Order not found', 404);

  const validTransitions = {
    pending: ['confirmed', 'cancelled'],
    confirmed: ['preparing', 'cancelled'],
    preparing: ['ready'],
    ready: ['out_for_delivery', 'delivered'],
    out_for_delivery: ['delivered'],
    delivered: [],
    cancelled: [],
  };

  if (!validTransitions[order.status]?.includes(status)) {
    throw new AppError(`Cannot transition from ${order.status} to ${status}`, 400);
  }

  await order.update({ status });

  // Notify customer
  if (order.customer_email) {
    emailService.sendOrderStatusUpdate(order.customer_email, order.customer_name, order.order_number, status)
      .catch(err => logger.error('Status email error:', err));
  }

  res.json({ success: true, message: 'Order status updated', data: { order } });
};

// ─── Admin: Analytics ────────────────────────────────────────────────────────
exports.getAnalytics = async (req, res) => {
  const { period = '7d' } = req.query;
  const days = period === '30d' ? 30 : period === '90d' ? 90 : 7;
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

  const [totalRevenue, totalOrders, pendingOrders] = await Promise.all([
    Order.sum('total', { where: { payment_status: 'paid', created_at: { [Op.gte]: since } } }),
    Order.count({ where: { created_at: { [Op.gte]: since } } }),
    Order.count({ where: { status: 'pending' } }),
  ]);

  res.json({
    success: true,
    data: {
      total_revenue: totalRevenue || 0,
      total_orders: totalOrders || 0,
      pending_orders: pendingOrders || 0,
      avg_order_value: totalOrders ? ((totalRevenue || 0) / totalOrders).toFixed(2) : 0,
    },
  });
};
