const express = require('express');
const router = express.Router();
const { Review, User, MenuItem } = require('../models');
const { authenticate, requireAdmin } = require('../middleware/auth.middleware');

// GET /api/reviews — all approved reviews
router.get('/', async (req, res) => {
  const { menu_item_id, page = 1, limit = 20 } = req.query;
  const where = { is_approved: true };
  if (menu_item_id) where.menu_item_id = menu_item_id;

  const { count, rows: reviews } = await Review.findAndCountAll({
    where,
    include: [{ model: User, as: 'user', attributes: ['name', 'avatar_url'] }],
    order: [['created_at', 'DESC']],
    limit: parseInt(limit),
    offset: (parseInt(page) - 1) * parseInt(limit),
  });
  res.json({ success: true, data: { reviews, total: count } });
});

// POST /api/reviews — create review (authenticated)
router.post('/', authenticate, async (req, res) => {
  const { order_id, menu_item_id, rating, comment } = req.body;
  if (!rating || rating < 1 || rating > 5) {
    return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
  }
  const review = await Review.create({
    user_id: req.user.id,
    order_id: order_id || null,
    menu_item_id: menu_item_id || null,
    rating,
    comment,
    is_approved: false, // requires admin approval
  });
  res.status(201).json({ success: true, message: 'Review submitted! It will appear after approval.', data: { review } });
});

// PATCH /api/reviews/:id/approve — admin only
router.patch('/:id/approve', authenticate, requireAdmin, async (req, res) => {
  const review = await Review.findByPk(req.params.id);
  if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
  await review.update({ is_approved: true, is_featured: req.body.is_featured ?? false });
  res.json({ success: true, data: { review } });
});

// DELETE /api/reviews/:id — admin only
router.delete('/:id', authenticate, requireAdmin, async (req, res) => {
  const review = await Review.findByPk(req.params.id);
  if (!review) return res.status(404).json({ success: false, message: 'Review not found' });
  await review.destroy();
  res.json({ success: true, message: 'Review deleted' });
});

// GET /api/reviews/pending — admin view pending reviews
router.get('/pending', authenticate, requireAdmin, async (req, res) => {
  const reviews = await Review.findAll({
    where: { is_approved: false },
    include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
    order: [['created_at', 'DESC']],
  });
  res.json({ success: true, data: { reviews } });
});

module.exports = router;
