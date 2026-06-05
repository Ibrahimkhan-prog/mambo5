const nodemailer = require('nodemailer');
const logger = require('../utils/logger');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.EMAIL_PORT) || 587,
  secure: process.env.EMAIL_SECURE === 'true',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const RESTAURANT_NAME = process.env.RESTAURANT_NAME || 'Pizza Mambo #5';
const RESTAURANT_PHONE = process.env.RESTAURANT_PHONE || '514-374-3833';
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3000';

const brandStyles = `
  body { font-family: Georgia, serif; background: #f9f5f0; margin: 0; padding: 0; }
  .container { max-width: 600px; margin: 0 auto; background: white; }
  .header { background: #8B1A1A; padding: 32px; text-align: center; }
  .header h1 { color: #D4A017; font-size: 28px; margin: 0; letter-spacing: 2px; }
  .header p { color: #FFF8F0; margin: 4px 0 0; font-size: 14px; }
  .body { padding: 32px; }
  .body h2 { color: #8B1A1A; }
  .order-box { background: #FFF8F0; border: 1px solid #e0d5c5; border-radius: 8px; padding: 20px; margin: 16px 0; }
  .order-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e0d5c5; }
  .total-row { font-weight: bold; font-size: 18px; color: #8B1A1A; }
  .btn { display: inline-block; background: #8B1A1A; color: white; padding: 14px 28px; border-radius: 4px; text-decoration: none; font-size: 16px; margin: 16px 0; }
  .footer { background: #1a1a1a; padding: 20px; text-align: center; color: #999; font-size: 12px; }
`;

async function sendEmail(to, subject, html) {
  try {
    await transporter.sendMail({
      from: process.env.EMAIL_FROM || `${RESTAURANT_NAME} <noreply@mambo5pizza.ca>`,
      to,
      subject,
      html,
    });
    logger.info(`📧 Email sent to ${to}: ${subject}`);
  } catch (error) {
    logger.error(`Failed to send email to ${to}:`, error);
    throw error;
  }
}

// ─── Verification Email ───────────────────────────────────────────────────────
exports.sendVerificationEmail = async (email, name, token) => {
  const verifyUrl = `${FRONTEND_URL}/verify-email/${token}`;
  await sendEmail(email, `Verify your ${RESTAURANT_NAME} account`, `
    <!DOCTYPE html><html><head><style>${brandStyles}</style></head><body>
    <div class="container">
      <div class="header">
        <h1>🍕 ${RESTAURANT_NAME}</h1>
        <p>Montréal, QC • 514-374-3833</p>
      </div>
      <div class="body">
        <h2>Welcome, ${name}! 🎉</h2>
        <p>Thank you for creating an account. Please verify your email to start ordering.</p>
        <a href="${verifyUrl}" class="btn">Verify Email Address</a>
        <p style="color:#999;font-size:13px;">This link expires in 24 hours.</p>
      </div>
      <div class="footer">${RESTAURANT_NAME} • 3583 Boul. St-Catherine Est, Montréal QC</div>
    </div></body></html>
  `);
};

// ─── Password Reset Email ─────────────────────────────────────────────────────
exports.sendPasswordResetEmail = async (email, name, token) => {
  const resetUrl = `${FRONTEND_URL}/reset-password/${token}`;
  await sendEmail(email, `Reset your ${RESTAURANT_NAME} password`, `
    <!DOCTYPE html><html><head><style>${brandStyles}</style></head><body>
    <div class="container">
      <div class="header">
        <h1>🍕 ${RESTAURANT_NAME}</h1>
      </div>
      <div class="body">
        <h2>Password Reset Request</h2>
        <p>Hi ${name}, you requested to reset your password.</p>
        <a href="${resetUrl}" class="btn">Reset Password</a>
        <p style="color:#999;font-size:13px;">This link expires in 1 hour. If you didn't request this, please ignore this email.</p>
      </div>
      <div class="footer">${RESTAURANT_NAME} • ${RESTAURANT_PHONE}</div>
    </div></body></html>
  `);
};

// ─── Order Confirmation Email ─────────────────────────────────────────────────
exports.sendOrderConfirmation = async (email, name, order) => {
  const trackUrl = `${FRONTEND_URL}/track/${order.order_number}`;
  await sendEmail(email, `Order Confirmed — ${order.order_number} 🍕`, `
    <!DOCTYPE html><html><head><style>${brandStyles}</style></head><body>
    <div class="container">
      <div class="header">
        <h1>🍕 ${RESTAURANT_NAME}</h1>
        <p>Order Confirmation</p>
      </div>
      <div class="body">
        <h2>Thanks, ${name}! Your order is confirmed ✅</h2>
        <div class="order-box">
          <div class="order-row"><span>Order Number</span><strong>${order.order_number}</strong></div>
          <div class="order-row"><span>Type</span><span>${order.type === 'delivery' ? '🚗 Delivery' : '🏪 Pickup'}</span></div>
          <div class="order-row"><span>Payment</span><span>${order.payment_method === 'cash' ? '💵 Cash on ' + (order.type === 'delivery' ? 'Delivery' : 'Pickup') : '💳 Card (Paid Online)'}</span></div>
          <div class="order-row"><span>Estimated Time</span><span>~${order.estimated_time} minutes</span></div>
          <div class="order-row"><span>Subtotal</span><span>$${order.subtotal}</span></div>
          ${order.discount > 0 ? `<div class="order-row"><span>Discount</span><span>-$${order.discount}</span></div>` : ''}
          <div class="order-row"><span>Tax (TPS+TVQ)</span><span>$${order.tax}</span></div>
          <div class="order-row total-row"><span>Total Paid</span><span>$${order.total}</span></div>
        </div>
        <a href="${trackUrl}" class="btn">Track Your Order</a>
      </div>
      <div class="footer">${RESTAURANT_NAME} • ${RESTAURANT_PHONE}</div>
    </div></body></html>
  `);
};

// ─── Order Status Update Email ────────────────────────────────────────────────
exports.sendOrderStatusUpdate = async (email, name, orderNumber, status) => {
  const statusMessages = {
    confirmed: { emoji: '✅', text: 'Your order has been confirmed!' },
    preparing: { emoji: '👨‍🍳', text: "We're preparing your delicious food!" },
    ready: { emoji: '📦', text: 'Your order is ready!' },
    out_for_delivery: { emoji: '🚗', text: 'Your order is on the way!' },
    delivered: { emoji: '🎉', text: 'Your order has been delivered. Enjoy!' },
    cancelled: { emoji: '❌', text: 'Your order has been cancelled.' },
  };

  const { emoji, text } = statusMessages[status] || { emoji: '📋', text: `Order status: ${status}` };

  await sendEmail(email, `${emoji} Order ${orderNumber} — ${text}`, `
    <!DOCTYPE html><html><head><style>${brandStyles}</style></head><body>
    <div class="container">
      <div class="header"><h1>🍕 ${RESTAURANT_NAME}</h1></div>
      <div class="body">
        <h2>${emoji} ${text}</h2>
        <p>Hi ${name}, your order <strong>${orderNumber}</strong> has been updated.</p>
        <a href="${FRONTEND_URL}/track/${orderNumber}" class="btn">Track Order</a>
      </div>
      <div class="footer">${RESTAURANT_NAME} • ${RESTAURANT_PHONE}</div>
    </div></body></html>
  `);
};

// ─── Payment Receipt ──────────────────────────────────────────────────────────
exports.sendPaymentReceipt = async (email, name, order) => {
  await sendEmail(email, `Payment Receipt — Order ${order.order_number}`, `
    <!DOCTYPE html><html><head><style>${brandStyles}</style></head><body>
    <div class="container">
      <div class="header"><h1>🍕 ${RESTAURANT_NAME}</h1><p>Payment Receipt</p></div>
      <div class="body">
        <h2>Payment Confirmed 💳</h2>
        <p>Hi ${name}, your payment of <strong>$${order.total} CAD</strong> has been received.</p>
        <div class="order-box">
          <div class="order-row"><span>Order</span><strong>${order.order_number}</strong></div>
          <div class="order-row total-row"><span>Amount Paid</span><span>$${order.total} CAD</span></div>
        </div>
        <a href="${FRONTEND_URL}/orders/${order.id}" class="btn">View Order</a>
      </div>
      <div class="footer">${RESTAURANT_NAME} • ${RESTAURANT_PHONE}</div>
    </div></body></html>
  `);
};

// ─── New Order Admin Notification ─────────────────────────────────────────────
exports.sendNewOrderNotification = async (adminEmail, order) => {
  await sendEmail(adminEmail, `🔔 New Order — ${order.order_number}`, `
    <!DOCTYPE html><html><head><style>${brandStyles}</style></head><body>
    <div class="container">
      <div class="header">
        <h1>🍕 ${RESTAURANT_NAME}</h1>
        <p>New Order Received!</p>
      </div>
      <div class="body">
        <h2>🔔 New Order: ${order.order_number}</h2>
        <div class="order-box">
          <div class="order-row"><span>Customer</span><strong>${order.customer_name}</strong></div>
          <div class="order-row"><span>Phone</span><span>${order.customer_phone || 'N/A'}</span></div>
          <div class="order-row"><span>Type</span><span>${order.type === 'delivery' ? '🚗 Delivery' : '🏪 Pickup'}</span></div>
          <div class="order-row"><span>Payment</span><span>${order.payment_method === 'cash' ? '💵 Cash on ' + (order.type === 'delivery' ? 'Delivery' : 'Pickup') : '💳 Card'}</span></div>
          ${order.delivery_address ? `<div class="order-row"><span>Address</span><span>${order.delivery_address.street}, ${order.delivery_address.city}</span></div>` : ''}
          <div class="order-row"><span>Subtotal</span><span>$${order.subtotal}</span></div>
          <div class="order-row"><span>Tax</span><span>$${order.tax}</span></div>
          <div class="order-row total-row"><span>Total</span><span>$${order.total} CAD</span></div>
        </div>
        ${order.notes ? `<p><strong>Notes:</strong> ${order.notes}</p>` : ''}
        <a href="${FRONTEND_URL}/admin/orders" class="btn">View in Admin Panel</a>
      </div>
      <div class="footer">${RESTAURANT_NAME} • ${RESTAURANT_PHONE}</div>
    </div></body></html>
  `);
};