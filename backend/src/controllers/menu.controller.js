const { Op } = require('sequelize');
const { Category, MenuItem, MenuItemVariant, Addon, Review } = require('../models');
const { AppError } = require('../utils/errors');

// ─── Get All Categories ───────────────────────────────────────────────────────
exports.getCategories = async (req, res) => {
  const categories = await Category.findAll({
    where: { is_active: true },
    order: [['display_order', 'ASC']],
    include: [{
      model: MenuItem,
      as: 'items',
      where: { is_available: true },
      attributes: ['id'],
      required: false,
    }],
  });

  res.json({
    success: true,
    data: {
      categories: categories.map(c => ({
        id: c.id,
        name: c.name,
        name_fr: c.name_fr,
        slug: c.slug,
        icon: c.icon,
        image_url: c.image_url,
        item_count: c.items?.length || 0,
      })),
    },
  });
};

// ─── Get All Menu Items ───────────────────────────────────────────────────────
exports.getMenuItems = async (req, res) => {
  const { category, search, featured, available, page = 1, limit = 500 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const where = {};
  if (available !== undefined) where.is_available = available === 'true';
  if (featured === 'true') where.is_featured = true;
  if (search) {
    where[Op.or] = [
      { name: { [Op.like]: `%${search}%` } },
      { name_fr: { [Op.like]: `%${search}%` } },
      { description: { [Op.like]: `%${search}%` } },
    ];
  }

  const categoryWhere = {};
  if (category) categoryWhere.slug = category;

  const { count, rows: items } = await MenuItem.findAndCountAll({
    where,
    include: [
      {
        model: Category,
        as: 'category',
        where: Object.keys(categoryWhere).length ? categoryWhere : undefined,
        attributes: ['id', 'name', 'name_fr', 'slug', 'icon'],
        required: !!category,
      },
      {
        model: MenuItemVariant,
        as: 'variants',
        where: { is_available: true },
        required: false,
        order: [['display_order', 'ASC']],
      },
      {
        model: Addon,
        as: 'addons',
        where: { is_available: true },
        required: false,
      },
    ],
    order: [
      ['display_order', 'ASC'],
      ['name', 'ASC'],
    ],
    limit: parseInt(limit),
    offset,
    distinct: true,
  });

  res.json({
    success: true,
    data: {
      items,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(count / parseInt(limit)),
      },
    },
  });
};

// ─── Get Single Item ──────────────────────────────────────────────────────────
exports.getMenuItem = async (req, res) => {
  const item = await MenuItem.findByPk(req.params.id, {
    include: [
      { model: Category, as: 'category' },
      { model: MenuItemVariant, as: 'variants', order: [['display_order', 'ASC']] },
      { model: Addon, as: 'addons' },
      {
        model: Review,
        as: 'reviews',
        where: { is_approved: true },
        required: false,
        limit: 10,
        order: [['created_at', 'DESC']],
      },
    ],
  });

  if (!item) throw new AppError('Menu item not found', 404);

  // Calculate average rating
  const ratings = item.reviews?.map(r => r.rating) || [];
  const avgRating = ratings.length
    ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1)
    : null;

  res.json({
    success: true,
    data: {
      item: {
        ...item.toJSON(),
        avg_rating: parseFloat(avgRating),
        review_count: ratings.length,
      },
    },
  });
};

// ─── Get Featured Items ───────────────────────────────────────────────────────
exports.getFeaturedItems = async (req, res) => {
  const items = await MenuItem.findAll({
    where: { is_featured: true, is_available: true },
    include: [
      { model: Category, as: 'category', attributes: ['id', 'name', 'slug'] },
      { model: MenuItemVariant, as: 'variants', order: [['display_order', 'ASC']] },
    ],
    order: [['display_order', 'ASC']],
    limit: 8,
  });

  res.json({ success: true, data: { items } });
};

// ─── Search Menu ──────────────────────────────────────────────────────────────
exports.searchMenu = async (req, res) => {
  const { q } = req.query;
  if (!q || q.trim().length < 2) {
    return res.json({ success: true, data: { items: [] } });
  }

  const items = await MenuItem.findAll({
    where: {
      is_available: true,
      [Op.or]: [
        { name: { [Op.like]: `%${q}%` } },
        { name_fr: { [Op.like]: `%${q}%` } },
        { description: { [Op.like]: `%${q}%` } },
        { tags: { [Op.like]: `%${q}%` } },
      ],
    },
    include: [
      { model: Category, as: 'category', attributes: ['id', 'name', 'slug'] },
      { model: MenuItemVariant, as: 'variants' },
    ],
    limit: 20,
  });

  res.json({ success: true, data: { items, query: q } });
};

// ─── Admin: Create Menu Item ──────────────────────────────────────────────────
exports.createMenuItem = async (req, res) => {
  const item = await MenuItem.create(req.body);

  if (req.body.variants?.length) {
    await MenuItemVariant.bulkCreate(
      req.body.variants.map(v => ({ ...v, menu_item_id: item.id }))
    );
  }

  if (req.body.addons?.length) {
    await Addon.bulkCreate(
      req.body.addons.map(a => ({ ...a, menu_item_id: item.id }))
    );
  }

  const created = await MenuItem.findByPk(item.id, {
    include: [
      { model: Category, as: 'category' },
      { model: MenuItemVariant, as: 'variants' },
      { model: Addon, as: 'addons' },
    ],
  });

  res.status(201).json({ success: true, data: { item: created } });
};

// ─── Admin: Update Menu Item ──────────────────────────────────────────────────
exports.updateMenuItem = async (req, res) => {
  const item = await MenuItem.findByPk(req.params.id);
  if (!item) throw new AppError('Menu item not found', 404);

  await item.update(req.body);

  res.json({ success: true, message: 'Item updated', data: { item } });
};

// ─── Admin: Delete Menu Item ──────────────────────────────────────────────────
exports.deleteMenuItem = async (req, res) => {
  const item = await MenuItem.findByPk(req.params.id);
  if (!item) throw new AppError('Menu item not found', 404);

  // Soft delete by making unavailable
  await item.update({ is_available: false });
  res.json({ success: true, message: 'Item removed from menu' });
};
