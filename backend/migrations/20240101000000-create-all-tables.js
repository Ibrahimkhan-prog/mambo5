'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {

    // ── 1. USERS ──────────────────────────────────────────────────────────────
    await queryInterface.createTable('users', {
      id:                    { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      name:                  { type: Sequelize.STRING(100), allowNull: false },
      email:                 { type: Sequelize.STRING(150), allowNull: false, unique: true },
      password_hash:         { type: Sequelize.STRING(255), allowNull: false },
      role:                  { type: Sequelize.ENUM('customer','admin','staff'), defaultValue: 'customer' },
      phone:                 { type: Sequelize.STRING(20), allowNull: true },
      address:               { type: Sequelize.TEXT, allowNull: true },
      is_verified:           { type: Sequelize.BOOLEAN, defaultValue: false },
      verification_token:    { type: Sequelize.STRING(255), allowNull: true },
      reset_password_token:  { type: Sequelize.STRING(255), allowNull: true },
      reset_password_expires:{ type: Sequelize.DATE, allowNull: true },
      last_login:            { type: Sequelize.DATE, allowNull: true },
      avatar_url:            { type: Sequelize.STRING(500), allowNull: true },
      created_at:            { type: Sequelize.DATE, allowNull: false },
      updated_at:            { type: Sequelize.DATE, allowNull: false },
    });

    // ── 2. CATEGORIES ─────────────────────────────────────────────────────────
    await queryInterface.createTable('categories', {
      id:            { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      name:          { type: Sequelize.STRING(100), allowNull: false },
      name_fr:       { type: Sequelize.STRING(100), allowNull: true },
      slug:          { type: Sequelize.STRING(100), allowNull: false, unique: true },
      icon:          { type: Sequelize.STRING(10), allowNull: true },
      image_url:     { type: Sequelize.STRING(500), allowNull: true },
      display_order: { type: Sequelize.INTEGER, defaultValue: 0 },
      is_active:     { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at:    { type: Sequelize.DATE, allowNull: false },
      updated_at:    { type: Sequelize.DATE, allowNull: false },
    });

    // ── 3. MENU ITEMS ─────────────────────────────────────────────────────────
    await queryInterface.createTable('menu_items', {
      id:               { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      category_id:      {
        type: Sequelize.INTEGER, allowNull: false,
        references: { model: 'categories', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'RESTRICT',
      },
      name:             { type: Sequelize.STRING(200), allowNull: false },
      name_fr:          { type: Sequelize.STRING(200), allowNull: true },
      description:      { type: Sequelize.TEXT, allowNull: true },
      description_fr:   { type: Sequelize.TEXT, allowNull: true },
      base_price:       { type: Sequelize.DECIMAL(10,2), allowNull: false },
      image_url:        { type: Sequelize.STRING(500), allowNull: true },
      thumbnail_url:    { type: Sequelize.STRING(500), allowNull: true },
      is_available:     { type: Sequelize.BOOLEAN, defaultValue: true },
      is_featured:      { type: Sequelize.BOOLEAN, defaultValue: false },
      is_halal:         { type: Sequelize.BOOLEAN, defaultValue: false },
      preparation_time: { type: Sequelize.INTEGER, defaultValue: 20 },
      calories:         { type: Sequelize.INTEGER, allowNull: true },
      allergens:        { type: Sequelize.JSON, allowNull: true },
      tags:             { type: Sequelize.JSON, allowNull: true },
      display_order:    { type: Sequelize.INTEGER, defaultValue: 0 },
      created_at:       { type: Sequelize.DATE, allowNull: false },
      updated_at:       { type: Sequelize.DATE, allowNull: false },
    });

    // ── 4. MENU ITEM VARIANTS ─────────────────────────────────────────────────
    await queryInterface.createTable('menu_item_variants', {
      id:            { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      menu_item_id:  {
        type: Sequelize.UUID, allowNull: false,
        references: { model: 'menu_items', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE',
      },
      name:          { type: Sequelize.STRING(50), allowNull: false },
      name_fr:       { type: Sequelize.STRING(50), allowNull: true },
      price:         { type: Sequelize.DECIMAL(10,2), allowNull: false },
      is_available:  { type: Sequelize.BOOLEAN, defaultValue: true },
      display_order: { type: Sequelize.INTEGER, defaultValue: 0 },
      created_at:    { type: Sequelize.DATE, allowNull: false },
      updated_at:    { type: Sequelize.DATE, allowNull: false },
    });

    // ── 5. ADDONS ─────────────────────────────────────────────────────────────
    await queryInterface.createTable('addons', {
      id:           { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      menu_item_id: {
        type: Sequelize.UUID, allowNull: false,
        references: { model: 'menu_items', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE',
      },
      name:         { type: Sequelize.STRING(100), allowNull: false },
      name_fr:      { type: Sequelize.STRING(100), allowNull: true },
      price:        { type: Sequelize.DECIMAL(10,2), allowNull: false },
      is_available: { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at:   { type: Sequelize.DATE, allowNull: false },
      updated_at:   { type: Sequelize.DATE, allowNull: false },
    });

    // ── 6. ORDERS ─────────────────────────────────────────────────────────────
    await queryInterface.createTable('orders', {
      id:                      { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id:                 {
        type: Sequelize.UUID, allowNull: true,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'SET NULL',
      },
      order_number:            { type: Sequelize.STRING(20), allowNull: false, unique: true },
      status:                  {
        type: Sequelize.ENUM('pending','confirmed','preparing','ready','out_for_delivery','delivered','cancelled'),
        defaultValue: 'pending',
      },
      type:                    { type: Sequelize.ENUM('delivery','pickup'), allowNull: false },
      subtotal:                { type: Sequelize.DECIMAL(10,2), allowNull: false },
      tax:                     { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      delivery_fee:            { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      discount:                { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      total:                   { type: Sequelize.DECIMAL(10,2), allowNull: false },
      coupon_code:             { type: Sequelize.STRING(50), allowNull: true },
      delivery_address:        { type: Sequelize.JSON, allowNull: true },
      customer_name:           { type: Sequelize.STRING(100), allowNull: true },
      customer_phone:          { type: Sequelize.STRING(20), allowNull: true },
      customer_email:          { type: Sequelize.STRING(150), allowNull: true },
      notes:                   { type: Sequelize.TEXT, allowNull: true },
      estimated_time:          { type: Sequelize.INTEGER, allowNull: true },
      payment_status:          {
        type: Sequelize.ENUM('pending','paid','failed','refunded','cash_on_delivery'),
        defaultValue: 'pending',
      },
      stripe_payment_intent_id:{ type: Sequelize.STRING(255), allowNull: true },
      payment_method:          { type: Sequelize.ENUM('card','cash'), defaultValue: 'card' },
      created_at:              { type: Sequelize.DATE, allowNull: false },
      updated_at:              { type: Sequelize.DATE, allowNull: false },
    });

    // ── 7. ORDER ITEMS ────────────────────────────────────────────────────────
    await queryInterface.createTable('order_items', {
      id:                   { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      order_id:             {
        type: Sequelize.UUID, allowNull: false,
        references: { model: 'orders', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE',
      },
      menu_item_id:         {
        type: Sequelize.UUID, allowNull: false,
        references: { model: 'menu_items', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'RESTRICT',
      },
      variant_id:           { type: Sequelize.INTEGER, allowNull: true },
      quantity:             { type: Sequelize.INTEGER, allowNull: false, defaultValue: 1 },
      unit_price:           { type: Sequelize.DECIMAL(10,2), allowNull: false },
      total_price:          { type: Sequelize.DECIMAL(10,2), allowNull: false },
      selected_addons:      { type: Sequelize.JSON, allowNull: true },
      special_instructions: { type: Sequelize.TEXT, allowNull: true },
      item_snapshot:        { type: Sequelize.JSON, allowNull: true },
      created_at:           { type: Sequelize.DATE, allowNull: false },
      updated_at:           { type: Sequelize.DATE, allowNull: false },
    });

    // ── 8. PAYMENTS ───────────────────────────────────────────────────────────
    await queryInterface.createTable('payments', {
      id:                      { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      order_id:                {
        type: Sequelize.UUID, allowNull: false,
        references: { model: 'orders', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'RESTRICT',
      },
      stripe_payment_intent_id:{ type: Sequelize.STRING(255), allowNull: true, unique: true },
      stripe_charge_id:        { type: Sequelize.STRING(255), allowNull: true },
      amount:                  { type: Sequelize.DECIMAL(10,2), allowNull: false },
      currency:                { type: Sequelize.STRING(3), defaultValue: 'CAD' },
      status:                  {
        type: Sequelize.ENUM('pending','succeeded','failed','refunded'),
        defaultValue: 'pending',
      },
      method:                  { type: Sequelize.STRING(50), allowNull: true },
      receipt_url:             { type: Sequelize.STRING(500), allowNull: true },
      failure_reason:          { type: Sequelize.TEXT, allowNull: true },
      refunded_at:             { type: Sequelize.DATE, allowNull: true },
      created_at:              { type: Sequelize.DATE, allowNull: false },
      updated_at:              { type: Sequelize.DATE, allowNull: false },
    });

    // ── 9. COUPONS ────────────────────────────────────────────────────────────
    await queryInterface.createTable('coupons', {
      id:               { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      code:             { type: Sequelize.STRING(50), allowNull: false, unique: true },
      description:      { type: Sequelize.STRING(255), allowNull: true },
      discount_type:    { type: Sequelize.ENUM('percentage','fixed'), allowNull: false },
      discount_value:   { type: Sequelize.DECIMAL(10,2), allowNull: false },
      min_order_amount: { type: Sequelize.DECIMAL(10,2), defaultValue: 0 },
      max_discount:     { type: Sequelize.DECIMAL(10,2), allowNull: true },
      max_uses:         { type: Sequelize.INTEGER, allowNull: true },
      used_count:       { type: Sequelize.INTEGER, defaultValue: 0 },
      expires_at:       { type: Sequelize.DATE, allowNull: true },
      is_active:        { type: Sequelize.BOOLEAN, defaultValue: true },
      created_at:       { type: Sequelize.DATE, allowNull: false },
      updated_at:       { type: Sequelize.DATE, allowNull: false },
    });

    // ── 10. REVIEWS ───────────────────────────────────────────────────────────
    await queryInterface.createTable('reviews', {
      id:           { type: Sequelize.UUID, defaultValue: Sequelize.UUIDV4, primaryKey: true },
      user_id:      {
        type: Sequelize.UUID, allowNull: false,
        references: { model: 'users', key: 'id' },
        onUpdate: 'CASCADE', onDelete: 'CASCADE',
      },
      order_id:     { type: Sequelize.UUID, allowNull: true },
      menu_item_id: { type: Sequelize.UUID, allowNull: true },
      rating:       { type: Sequelize.INTEGER, allowNull: false },
      comment:      { type: Sequelize.TEXT, allowNull: true },
      is_approved:  { type: Sequelize.BOOLEAN, defaultValue: false },
      is_featured:  { type: Sequelize.BOOLEAN, defaultValue: false },
      created_at:   { type: Sequelize.DATE, allowNull: false },
      updated_at:   { type: Sequelize.DATE, allowNull: false },
    });

    // ── 11. RESTAURANT SETTINGS ───────────────────────────────────────────────
    await queryInterface.createTable('restaurant_settings', {
      id:         { type: Sequelize.INTEGER, autoIncrement: true, primaryKey: true },
      key:        { type: Sequelize.STRING(100), allowNull: false, unique: true },
      value:      { type: Sequelize.TEXT, allowNull: true },
      type:       { type: Sequelize.ENUM('string','number','boolean','json'), defaultValue: 'string' },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });

    // ── INDEXES ───────────────────────────────────────────────────────────────
    await queryInterface.addIndex('users',      ['email']);
    await queryInterface.addIndex('menu_items', ['category_id']);
    await queryInterface.addIndex('menu_items', ['is_featured']);
    await queryInterface.addIndex('orders',     ['user_id']);
    await queryInterface.addIndex('orders',     ['status']);
    await queryInterface.addIndex('orders',     ['order_number']);
  },

  down: async (queryInterface) => {
    const tables = [
      'restaurant_settings', 'reviews', 'coupons', 'payments',
      'order_items', 'orders', 'addons', 'menu_item_variants',
      'menu_items', 'categories', 'users',
    ];
    for (const table of tables) {
      await queryInterface.dropTable(table, { force: true });
    }
  },
};
