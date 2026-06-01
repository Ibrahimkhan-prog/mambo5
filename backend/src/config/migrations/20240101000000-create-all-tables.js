'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Users
    await queryInterface.createTable('users', {
      id:                    { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      name:                  { type: Sequelize.STRING(100), allowNull: false },
      email:                 { type: Sequelize.STRING(150), allowNull: false, unique: true },
      password_hash:         { type: Sequelize.STRING(255), allowNull: false },
      role:                  { type: Sequelize.ENUM('customer','admin','staff'), defaultValue: 'customer' },
      phone:                 { type: Sequelize.STRING(20) },
      address:               { type: Sequelize.TEXT },
      is_verified:           { type: Sequelize.BOOLEAN, defaultValue: false },
      verification_token:    { type: Sequelize.STRING(255) },
      reset_password_token:  { type: Sequelize.STRING(255) },
      reset_password_expires:{ type: Sequelize.DATE },
      last_login:            { type: Sequelize.DATE },
      avatar_url:            { type: Sequelize.STRING(500) },
      created_at:            { type: Sequelize.DATE, allowNull: false },
      updated_at:            { type: Sequelize.DATE, allowNull: false },
    });

    // Categories
    await queryInterface.createTable('categories', {
      id:            { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name:          { type: Sequelize.STRING(100), allowNull: false },
      name_fr:       { type: Sequelize.STRING(100) },
      slug:          { type: Sequelize.STRING(100), allowNull: false, unique: true },
      icon:          { type: Sequelize.STRING(10) },
      image_url:     { type: Sequelize.STRING(500) },
      display_order: { type: Sequelize.INTEGER, defaultValue: 0 },
      is_active:     { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at:    { type: Sequelize.DATE, allowNull: false },
      updated_at:    { type: Sequelize.DATE, allowNull: false },
    });

    // Menu Items
    await queryInterface.createTable('menu_items', {
      id:               { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      category_id:      { type: Sequelize.INTEGER, allowNull: false, references: { model: 'categories', key: 'id' } },
      name:             { type: Sequelize.STRING(200), allowNull: false },
      name_fr:          { type: Sequelize.STRING(200) },
      description:      { type: Sequelize.TEXT },
      description_fr:   { type: Sequelize.TEXT },
      base_price:       { type: Sequelize.DECIMAL(10,2), allowNull: false },
      image_url:        { type: Sequelize.STRING(500) },
      thumbnail_url:    { type: Sequelize.STRING(500) },
      is_available:     { type: Sequelize.BOOLEAN, defaultValue: true },
      is_featured:      { type: Sequelize.BOOLEAN, defaultValue: false },
      is_halal:         { type: Sequelize.BOOLEAN, defaultValue: false },
      preparation_time: { type: Sequelize.INTEGER, defaultValue: 20 },
      calories:         { type: Sequelize.INTEGER },
      allergens:        { type: Sequelize.JSON },
      tags:             { type: Sequelize.JSON },
      display_order:    { type: Sequelize.INTEGER, defaultValue: 0 },
      created_at:       { type: Sequelize.DATE, allowNull: false },
      updated_at:       { type: Sequelize.DATE, allowNull: false },
    });

    // Menu Item Variants
    await queryInterface.createTable('menu_item_variants', {
      id:           { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      menu_item_id: { type: Sequelize.UUID, allowNull: false, references: { model: 'menu_items', key: 'id' } },
      name:         { type: Sequelize.STRING(50), allowNull: false },
      name_fr:      { type: Sequelize.STRING(50) },
      price:        { type: Sequelize.DECIMAL(10,2), allowNull: false },
      is_available: { type: Sequelize.BOOLEAN, defaultValue: true },
      display_order:{ type: Sequelize.INTEGER, defaultValue: 0 },
      created_at:   { type: Sequelize.DATE, allowNull: false },
      updated_at:   { type: Sequelize.DATE, allowNull: false },
    });

    // Addons
    await queryInterface.createTable('addons', {
      id:           { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      menu_item_id: { type: Sequelize.UUID, allowNull: false, references: { model: 'menu_items', key: 'id' } },
      name:         { type: Sequelize.STRING(100), allowNull: false },
      name_fr:      { type: Sequelize.STRING(100) },
      price:        { type: Sequelize.DECIMAL(10,2), allowNull: false },
      is_available: { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at:   { type: Sequelize.DATE, allowNull: false },
      updated_at:   { type: Sequelize.DATE, allowNull: false },
    });

    // Orders
    await queryInterface.createTable('orders', {
      id:                      { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id:                 { type: Sequelize.UUID, references: { model: 'users', key: 'id' }, onDelete: 'SET NULL' },
      order_number:            { type: Sequelize.STRING(20), allowNull: false, unique: true },
      status:                  { type: Sequelize.ENUM('pending','confirmed','preparing','ready','out_for_delivery','delivered','cancelled'), defaultValue: 'pending' },
      type:                    { type: Sequelize.ENUM('delivery','pickup'), allowNull: false },
      subtotal:                { type: Sequelize.DECIMAL(10,2), allowNull: false },
      tax:                     { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      delivery_fee:            { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      discount:                { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      total:                   { type: Sequelize.DECIMAL(10,2), allowNull: false },
      coupon_code:             { type: Sequelize.STRING(50) },
      delivery_address:        { type: Sequelize.JSON },
      customer_name:           { type: Sequelize.STRING(100) },
      customer_phone:          { type: Sequelize.STRING(20) },
      customer_email:          { type: Sequelize.STRING(150) },
      notes:                   { type: Sequelize.TEXT },
      estimated_time:          { type: Sequelize.INTEGER },
      payment_status:          { type: Sequelize.ENUM('pending','paid','failed','refunded'), defaultValue: 'pending' },
      stripe_payment_intent_id:{ type: Sequelize.STRING(255) },
      created_at:              { type: Sequelize.DATE, allowNull: false },
      updated_at:              { type: Sequelize.DATE, allowNull: false },
    });

    // Order Items
    await queryInterface.createTable('order_items', {
      id:                   { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      order_id:             { type: Sequelize.UUID, allowNull: false, references: { model: 'orders', key: 'id' }, onDelete: 'CASCADE' },
      menu_item_id:         { type: Sequelize.UUID, allowNull: false, references: { model: 'menu_items', key: 'id' } },
      variant_id:           { type: Sequelize.INTEGER },
      quantity:             { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      unit_price:           { type: Sequelize.DECIMAL(10,2), allowNull: false },
      total_price:          { type: Sequelize.DECIMAL(10,2), allowNull: false },
      selected_addons:      { type: Sequelize.JSON },
      special_instructions: { type: Sequelize.TEXT },
      item_snapshot:        { type: Sequelize.JSON },
      created_at:           { type: Sequelize.DATE, allowNull: false },
      updated_at:           { type: Sequelize.DATE, allowNull: false },
    });

    // Payments
    await queryInterface.createTable('payments', {
      id:                      { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      order_id:                { type: Sequelize.UUID, allowNull: false, references: { model: 'orders', key: 'id' } },
      stripe_payment_intent_id:{ type: Sequelize.STRING(255), unique: true },
      stripe_charge_id:        { type: Sequelize.STRING(255) },
      amount:                  { type: Sequelize.DECIMAL(10,2), allowNull: false },
      currency:                { type: Sequelize.STRING(3), defaultValue: 'CAD' },
      status:                  { type: Sequelize.ENUM('pending','succeeded','failed','refunded'), defaultValue: 'pending' },
      method:                  { type: Sequelize.STRING(50) },
      receipt_url:             { type: Sequelize.STRING(500) },
      failure_reason:          { type: Sequelize.TEXT },
      refunded_at:             { type: Sequelize.DATE },
      created_at:              { type: Sequelize.DATE, allowNull: false },
      updated_at:              { type: Sequelize.DATE, allowNull: false },
    });

    // Coupons
    await queryInterface.createTable('coupons', {
      id:                { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      code:              { type: Sequelize.STRING(50), allowNull: false, unique: true },
      description:       { type: Sequelize.STRING(255) },
      discount_type:     { type: Sequelize.ENUM('percentage','fixed'), allowNull: false },
      discount_value:    { type: Sequelize.DECIMAL(10,2), allowNull: false },
      min_order_amount:  { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      max_discount:      { type: Sequelize.DECIMAL(10,2) },
      max_uses:          { type: Sequelize.INTEGER },
      used_count:        { type: Sequelize.INTEGER, defaultValue: 0 },
      expires_at:        { type: Sequelize.DATE },
      is_active:         { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at:        { type: Sequelize.DATE, allowNull: false },
      updated_at:        { type: Sequelize.DATE, allowNull: false },
    });

    // Reviews
    await queryInterface.createTable('reviews', {
      id:           { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id:      { type: Sequelize.UUID, allowNull: false, references: { model: 'users', key: 'id' } },
      order_id:     { type: Sequelize.UUID },
      menu_item_id: { type: Sequelize.UUID },
      rating:       { type: Sequelize.INTEGER, allowNull: false },
      comment:      { type: Sequelize.TEXT },
      is_approved:  { type: Sequelize.BOOLEAN, defaultValue: false },
      is_featured:  { type: Sequelize.BOOLEAN, defaultValue: false },
      created_at:   { type: Sequelize.DATE, allowNull: false },
      updated_at:   { type: Sequelize.DATE, allowNull: false },
    });

    // Restaurant Settings
    await queryInterface.createTable('restaurant_settings', {
      id:         { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      key:        { type: Sequelize.STRING(100), allowNull: false, unique: true },
      value:      { type: Sequelize.TEXT },
      type:       { type: Sequelize.ENUM('string','number','boolean','json'), defaultValue: 'string' },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
  },

  down: async (queryInterface) => {
    // Drop in reverse FK order
    for (const table of ['restaurant_settings','reviews','coupons','payments','order_items','orders','addons','menu_item_variants','menu_items','categories','users']) {
      await queryInterface.dropTable(table, { force: true });
    }
  },
};
