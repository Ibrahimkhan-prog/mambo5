const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menu.controller');
const { authenticate, requireAdmin } = require('../middleware/auth.middleware');

// Public routes
router.get('/categories', menuController.getCategories);
router.get('/items', menuController.getMenuItems);
router.get('/featured', menuController.getFeaturedItems);
router.get('/search', menuController.searchMenu);
router.get('/items/:id', menuController.getMenuItem);

// Admin routes
router.post('/items', authenticate, requireAdmin, menuController.createMenuItem);
router.put('/items/:id', authenticate, requireAdmin, menuController.updateMenuItem);
router.delete('/items/:id', authenticate, requireAdmin, menuController.deleteMenuItem);

module.exports = router;
