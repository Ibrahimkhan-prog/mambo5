const stripe = require('../config/stripe');
const { Order, Payment } = require('../models');
const emailService = require('../services/emailService');
const { AppError } = require('../utils/errors');
const logger = require('../utils/logger');

// ─── Create Payment Intent ────────────────────────────────────────────────────
exports.createPaymentIntent = async (req, res) => {
  const { order_id } = req.body;

  const order = await Order.findByPk(order_id);
  if (!order) throw new AppError('Order not found', 404);
  if (order.payment_status === 'paid') throw new AppError('Order already paid', 400);

  // Amount in cents (Stripe requires integer cents)
  const amountCents = Math.round(parseFloat(order.total) * 100);

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountCents,
    currency: 'cad',
    metadata: {
      order_id: order.id,
      order_number: order.order_number,
      customer_email: order.customer_email || '',
    },
    description: `Pizza Mambo #5 - Order ${order.order_number}`,
    receipt_email: order.customer_email || undefined,
  });

  // Save payment intent to DB
  await Payment.create({
    order_id: order.id,
    stripe_payment_intent_id: paymentIntent.id,
    amount: order.total,
    currency: 'CAD',
    status: 'pending',
  });

  // Store intent ID on order
  await order.update({ stripe_payment_intent_id: paymentIntent.id });

  res.json({
    success: true,
    data: {
      client_secret: paymentIntent.client_secret,
      payment_intent_id: paymentIntent.id,
      amount: amountCents,
    },
  });
};

// ─── Stripe Webhook ───────────────────────────────────────────────────────────
exports.handleWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.STRIPE_WEBHOOK_SECRET);
  } catch (err) {
    logger.error('Webhook signature verification failed:', err.message);
    return res.status(400).json({ error: `Webhook Error: ${err.message}` });
  }

  switch (event.type) {
    case 'payment_intent.succeeded': {
      const intent = event.data.object;
      await handlePaymentSuccess(intent);
      break;
    }
    case 'payment_intent.payment_failed': {
      const intent = event.data.object;
      await handlePaymentFailure(intent);
      break;
    }
    case 'charge.refunded': {
      const charge = event.data.object;
      await handleRefund(charge);
      break;
    }
    default:
      logger.debug(`Unhandled webhook event: ${event.type}`);
  }

  res.json({ received: true });
};

async function handlePaymentSuccess(intent) {
  const order = await Order.findOne({ where: { stripe_payment_intent_id: intent.id } });
  if (!order) return logger.error(`No order for intent: ${intent.id}`);

  await Promise.all([
    order.update({ payment_status: 'paid', status: 'confirmed' }),
    Payment.update(
      { status: 'succeeded', stripe_charge_id: intent.latest_charge },
      { where: { stripe_payment_intent_id: intent.id } }
    ),
  ]);

  logger.info(`✅ Payment succeeded for order ${order.order_number}`);

  // Send receipt
  if (order.customer_email) {
    emailService.sendPaymentReceipt(order.customer_email, order.customer_name, order)
      .catch(err => logger.error('Receipt email error:', err));
  }
}

async function handlePaymentFailure(intent) {
  const order = await Order.findOne({ where: { stripe_payment_intent_id: intent.id } });
  if (!order) return;

  await Promise.all([
    order.update({ payment_status: 'failed' }),
    Payment.update(
      { status: 'failed', failure_reason: intent.last_payment_error?.message },
      { where: { stripe_payment_intent_id: intent.id } }
    ),
  ]);

  logger.warn(`❌ Payment failed for order ${order.order_number}`);
}

async function handleRefund(charge) {
  const payment = await Payment.findOne({ where: { stripe_charge_id: charge.id } });
  if (!payment) return;

  await payment.update({ status: 'refunded', refunded_at: new Date() });
  const order = await Order.findByPk(payment.order_id);
  if (order) await order.update({ payment_status: 'refunded' });
}

// ─── Get Payment Status ───────────────────────────────────────────────────────
exports.getPaymentStatus = async (req, res) => {
  const { payment_intent_id } = req.params;
  const payment = await Payment.findOne({
    where: { stripe_payment_intent_id: payment_intent_id },
    include: [{ model: Order, as: 'order' }],
  });

  if (!payment) throw new AppError('Payment not found', 404);
  res.json({ success: true, data: { payment } });
};
