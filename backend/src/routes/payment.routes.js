const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/payment.controller');
const { optionalAuth } = require('../middleware/auth.middleware');

router.post('/create-intent', optionalAuth, paymentController.createPaymentIntent);
router.post('/webhook', paymentController.handleWebhook);
router.get('/status/:payment_intent_id', paymentController.getPaymentStatus);

module.exports = router;
