const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

// ─── User Model ──────────────────────────────────────────────────────────────
const User = sequelize.define('User', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  email: { type: DataTypes.STRING(150), allowNull: false, unique: true, validate: { isEmail: true } },
  password_hash: { type: DataTypes.STRING(255), allowNull: false },
  role: { type: DataTypes.ENUM('customer', 'admin', 'staff'), defaultValue: 'customer' },
  phone: { type: DataTypes.STRING(20) },
  address: { type: DataTypes.TEXT },
  is_verified: { type: DataTypes.BOOLEAN, defaultValue: false },
  verification_token: { type: DataTypes.STRING(255) },
  reset_password_token: { type: DataTypes.STRING(255) },
  reset_password_expires: { type: DataTypes.DATE },
  last_login: { type: DataTypes.DATE },
  avatar_url: { type: DataTypes.STRING(500) },
}, { tableName: 'users', indexes: [{ fields: ['email'] }] });

// ─── Category Model ───────────────────────────────────────────────────────────
const Category = sequelize.define('Category', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(100), allowNull: false },
  name_fr: { type: DataTypes.STRING(100) },
  slug: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  icon: { type: DataTypes.STRING(10) }, // emoji or icon name
  image_url: { type: DataTypes.STRING(500) },
  display_order: { type: DataTypes.INTEGER, defaultValue: 0 },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'categories' });

// ─── MenuItem Model ───────────────────────────────────────────────────────────
const MenuItem = sequelize.define('MenuItem', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  category_id: { type: DataTypes.INTEGER, allowNull: false },
  name: { type: DataTypes.STRING(200), allowNull: false },
  name_fr: { type: DataTypes.STRING(200) },
  description: { type: DataTypes.TEXT },
  description_fr: { type: DataTypes.TEXT },
  base_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  image_url: { type: DataTypes.STRING(500) },
  thumbnail_url: { type: DataTypes.STRING(500) },
  is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
  is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_halal: { type: DataTypes.BOOLEAN, defaultValue: false },
  preparation_time: { type: DataTypes.INTEGER, defaultValue: 20 }, // minutes
  calories: { type: DataTypes.INTEGER },
  allergens: { type: DataTypes.JSON }, // array of allergen strings
  tags: { type: DataTypes.JSON }, // e.g. ['spicy', 'vegetarian']
  display_order: { type: DataTypes.INTEGER, defaultValue: 0 },
}, {
  tableName: 'menu_items',
  indexes: [{ fields: ['category_id'] }, { fields: ['is_featured'] }, { fields: ['name'] }]
});

// ─── MenuItemVariant Model ────────────────────────────────────────────────────
const MenuItemVariant = sequelize.define('MenuItemVariant', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  menu_item_id: { type: DataTypes.UUID, allowNull: false },
  name: { type: DataTypes.STRING(50), allowNull: false }, // e.g. '10"', '12"', '14"', '16"'
  name_fr: { type: DataTypes.STRING(50) },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
  display_order: { type: DataTypes.INTEGER, defaultValue: 0 },
}, { tableName: 'menu_item_variants' });

// ─── Addon Model ──────────────────────────────────────────────────────────────
const Addon = sequelize.define('Addon', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  menu_item_id: { type: DataTypes.UUID, allowNull: false },
  name: { type: DataTypes.STRING(100), allowNull: false },
  name_fr: { type: DataTypes.STRING(100) },
  price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  is_available: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'addons' });

// ─── Order Model ──────────────────────────────────────────────────────────────
const Order = sequelize.define('Order', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID },
  order_number: { type: DataTypes.STRING(20), allowNull: false, unique: true },
  status: {
    type: DataTypes.ENUM('pending', 'confirmed', 'preparing', 'ready', 'out_for_delivery', 'delivered', 'cancelled'),
    defaultValue: 'pending',
  },
  type: { type: DataTypes.ENUM('delivery', 'pickup'), allowNull: false },
  subtotal: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  tax: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  delivery_fee: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  discount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  total: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  coupon_code: { type: DataTypes.STRING(50) },
  delivery_address: { type: DataTypes.JSON },
  customer_name: { type: DataTypes.STRING(100) },
  customer_phone: { type: DataTypes.STRING(20) },
  customer_email: { type: DataTypes.STRING(150) },
  notes: { type: DataTypes.TEXT },
  estimated_time: { type: DataTypes.INTEGER }, // minutes
  payment_status: { type: DataTypes.ENUM('pending', 'paid', 'failed', 'refunded'), defaultValue: 'pending' },
  stripe_payment_intent_id: { type: DataTypes.STRING(255) },
      payment_method: { type: DataTypes.ENUM('card','cash'), defaultValue: 'card' },
}, {
  tableName: 'orders',
  indexes: [{ fields: ['order_number'] }, { fields: ['user_id'] }, { fields: ['status'] }]
});

// ─── OrderItem Model ──────────────────────────────────────────────────────────
const OrderItem = sequelize.define('OrderItem', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  order_id: { type: DataTypes.UUID, allowNull: false },
  menu_item_id: { type: DataTypes.UUID, allowNull: false },
  variant_id: { type: DataTypes.INTEGER },
  quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
  unit_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  total_price: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  selected_addons: { type: DataTypes.JSON }, // [{id, name, price}]
  special_instructions: { type: DataTypes.TEXT },
  item_snapshot: { type: DataTypes.JSON }, // snapshot of item at time of order
}, { tableName: 'order_items' });

// ─── Payment Model ────────────────────────────────────────────────────────────
const Payment = sequelize.define('Payment', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  order_id: { type: DataTypes.UUID, allowNull: false },
  stripe_payment_intent_id: { type: DataTypes.STRING(255), unique: true },
  stripe_charge_id: { type: DataTypes.STRING(255) },
  amount: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  currency: { type: DataTypes.STRING(3), defaultValue: 'CAD' },
  status: { type: DataTypes.ENUM('pending', 'succeeded', 'failed', 'refunded'), defaultValue: 'pending' },
  method: { type: DataTypes.STRING(50) }, // card, etc.
  receipt_url: { type: DataTypes.STRING(500) },
  failure_reason: { type: DataTypes.TEXT },
  refunded_at: { type: DataTypes.DATE },
}, { tableName: 'payments' });

// ─── Coupon Model ─────────────────────────────────────────────────────────────
const Coupon = sequelize.define('Coupon', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  code: { type: DataTypes.STRING(50), allowNull: false, unique: true },
  description: { type: DataTypes.STRING(255) },
  discount_type: { type: DataTypes.ENUM('percentage', 'fixed'), allowNull: false },
  discount_value: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  min_order_amount: { type: DataTypes.DECIMAL(10, 2), defaultValue: 0 },
  max_discount: { type: DataTypes.DECIMAL(10, 2) }, // cap for percentage discounts
  max_uses: { type: DataTypes.INTEGER },
  used_count: { type: DataTypes.INTEGER, defaultValue: 0 },
  expires_at: { type: DataTypes.DATE },
  is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
}, { tableName: 'coupons' });

// ─── Review Model ─────────────────────────────────────────────────────────────
const Review = sequelize.define('Review', {
  id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
  user_id: { type: DataTypes.UUID, allowNull: false },
  order_id: { type: DataTypes.UUID },
  menu_item_id: { type: DataTypes.UUID },
  rating: { type: DataTypes.INTEGER, allowNull: false, validate: { min: 1, max: 5 } },
  comment: { type: DataTypes.TEXT },
  is_approved: { type: DataTypes.BOOLEAN, defaultValue: false },
  is_featured: { type: DataTypes.BOOLEAN, defaultValue: false },
}, { tableName: 'reviews' });

// ─── RestaurantSetting Model ──────────────────────────────────────────────────
const RestaurantSetting = sequelize.define('RestaurantSetting', {
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  key: { type: DataTypes.STRING(100), allowNull: false, unique: true },
  value: { type: DataTypes.TEXT },
  type: { type: DataTypes.ENUM('string', 'number', 'boolean', 'json'), defaultValue: 'string' },
}, { tableName: 'restaurant_settings' });

// ─── Associations ─────────────────────────────────────────────────────────────
MenuItem.belongsTo(Category, { foreignKey: 'category_id', as: 'category' });
Category.hasMany(MenuItem, { foreignKey: 'category_id', as: 'items' });

MenuItem.hasMany(MenuItemVariant, { foreignKey: 'menu_item_id', as: 'variants' });
MenuItemVariant.belongsTo(MenuItem, { foreignKey: 'menu_item_id', as: 'item' });

MenuItem.hasMany(Addon, { foreignKey: 'menu_item_id', as: 'addons' });
Addon.belongsTo(MenuItem, { foreignKey: 'menu_item_id', as: 'item' });

Order.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(Order, { foreignKey: 'user_id', as: 'orders' });

Order.hasMany(OrderItem, { foreignKey: 'order_id', as: 'items' });
OrderItem.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

OrderItem.belongsTo(MenuItem, { foreignKey: 'menu_item_id', as: 'menuItem' });
MenuItem.hasMany(OrderItem, { foreignKey: 'menu_item_id', as: 'orderItems' });

Order.hasOne(Payment, { foreignKey: 'order_id', as: 'payment' });
Payment.belongsTo(Order, { foreignKey: 'order_id', as: 'order' });

Review.belongsTo(User, { foreignKey: 'user_id', as: 'user' });
User.hasMany(Review, { foreignKey: 'user_id', as: 'reviews' });

Review.belongsTo(MenuItem, { foreignKey: 'menu_item_id', as: 'menuItem' });
MenuItem.hasMany(Review, { foreignKey: 'menu_item_id', as: 'reviews' });

module.exports = {
  sequelize,
  User,
  Category,
  MenuItem,
  MenuItemVariant,
  Addon,
  Order,
  OrderItem,
  Payment,
  Coupon,
  Review,
  RestaurantSetting,
};
