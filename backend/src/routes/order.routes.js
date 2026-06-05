const express = require('express');
const router = express.Router();
const orderController = require('../controllers/order.controller');
const { optionalAuth, authenticate, requireStaff, requireAdmin } = require('../middleware/auth.middleware');
const { validateOrder } = require('../middleware/validate');
const { orderLimiter } = require('../middleware/rateLimiter');

router.post('/', optionalAuth, orderLimiter, validateOrder, orderController.createOrder);
router.get('/my-orders', authenticate, orderController.getMyOrders);
router.get('/track/:orderNumber', orderController.trackOrder);
router.patch('/:orderNumber/cancel', orderController.cancelOrder);
router.get('/admin/all', authenticate, requireStaff, orderController.getAllOrders);
router.get('/admin/analytics', authenticate, requireAdmin, orderController.getAnalytics);
router.get('/:id', optionalAuth, orderController.getOrder);
router.patch('/:id/status', authenticate, requireStaff, orderController.updateOrderStatus);

module.exports = router;