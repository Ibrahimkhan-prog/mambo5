const express = require('express');
const router = express.Router();
const { Coupon } = require('../models');
const { Op } = require('sequelize');
const { optionalAuth } = require('../middleware/auth.middleware');

router.post('/validate', optionalAuth, async (req, res) => {
  const { code, subtotal = 0 } = req.body;
  if (!code) return res.status(400).json({ success: false, message: 'Coupon code required' });

  const coupon = await Coupon.findOne({
    where: {
      code: code.toUpperCase().trim(),
      is_active: true,
      [Op.or]: [{ expires_at: null }, { expires_at: { [Op.gt]: new Date() } }],
    },
  });

  if (!coupon) return res.status(404).json({ success: false, message: 'Invalid or expired coupon code' });
  if (coupon.max_uses && coupon.used_count >= coupon.max_uses) {
    return res.status(400).json({ success: false, message: 'This coupon has reached its usage limit' });
  }
  if (parseFloat(subtotal) < parseFloat(coupon.min_order_amount || 0)) {
    return res.status(400).json({ success: false, message: `Minimum order of $${coupon.min_order_amount} required for this coupon` });
  }

  let discount = coupon.discount_type === 'percentage'
    ? Math.min((subtotal * parseFloat(coupon.discount_value)) / 100, parseFloat(coupon.max_discount || Infinity))
    : parseFloat(coupon.discount_value);

  res.json({
    success: true,
    data: { coupon: { code: coupon.code, description: coupon.description, discount_type: coupon.discount_type, discount_value: coupon.discount_value }, discount: discount.toFixed(2) },
  });
});

module.exports = router;
