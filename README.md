# 🍕 Pizza Mambo #5 — Full-Stack Restaurant Platform

A production-ready, enterprise-grade restaurant ordering platform for **Pizza Mambo #5** in Montreal, QC.

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router) + TypeScript |
| Styling | Tailwind CSS + Framer Motion |
| State | Zustand |
| Backend | Node.js + Express.js |
| Database | MySQL 8 + Sequelize ORM |
| Auth | JWT + bcrypt |
| Payments | Stripe |
| Images | Cloudinary |
| Email | Nodemailer (Gmail/SendGrid) |
| Frontend Host | Vercel |
| Backend Host | Render / VPS |

---

## 📁 Project Structure

```
mambo5/
├── backend/                    # Express REST API
│   ├── src/
│   │   ├── config/             # DB, Cloudinary, Stripe config
│   │   ├── controllers/        # Route handlers (MVC)
│   │   ├── middleware/         # Auth, rate limit, validation
│   │   ├── models/             # Sequelize models
│   │   ├── routes/             # API route definitions
│   │   ├── services/           # Business logic services
│   │   └── utils/              # Helpers, validators
│   ├── .env.example
│   └── package.json
│
└── frontend/                   # Next.js App
    ├── src/
    │   ├── app/                # App Router pages
    │   ├── components/         # Reusable UI components
    │   ├── store/              # Zustand stores
    │   ├── hooks/              # Custom React hooks
    │   ├── types/              # TypeScript interfaces
    │   └── utils/              # Frontend utilities
    ├── public/
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MySQL 8+
- npm or yarn

### 1. Clone & Install

```bash
git clone https://github.com/youruser/mambo5.git
cd mambo5

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### 2. Environment Setup

```bash
# Backend
cp backend/.env.example backend/.env
# Fill in all values

# Frontend
cp frontend/.env.example frontend/.env.local
# Fill in all values
```

### 3. Database Setup

```bash
# Create MySQL database
mysql -u root -p -e "CREATE DATABASE mambo5_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run migrations & seed
cd backend
npm run db:migrate
npm run db:seed
```

### 4. Start Development

```bash
# Backend (port 5000)
cd backend && npm run dev

# Frontend (port 3000)
cd frontend && npm run dev
```

---

## 🗄️ Database Schema

```
Users ──────────────────────────────────────────────────
  id, name, email, password_hash, role, is_verified,
  phone, address, created_at

Categories ─────────────────────────────────────────────
  id, name, name_fr, slug, icon, display_order, is_active

MenuItems ──────────────────────────────────────────────
  id, category_id, name, name_fr, description, description_fr,
  base_price, image_url, is_available, is_featured,
  preparation_time, calories, allergens, created_at

MenuItemVariants ───────────────────────────────────────
  id, menu_item_id, name, price_modifier

Addons ─────────────────────────────────────────────────
  id, menu_item_id, name, price, is_available

Orders ─────────────────────────────────────────────────
  id, user_id, order_number, status, type (delivery/pickup),
  subtotal, tax, delivery_fee, discount, total,
  delivery_address, notes, estimated_time, created_at

OrderItems ─────────────────────────────────────────────
  id, order_id, menu_item_id, variant_id, quantity,
  unit_price, addons, special_instructions

Payments ───────────────────────────────────────────────
  id, order_id, stripe_payment_intent_id, amount,
  status, method, created_at

Coupons ────────────────────────────────────────────────
  id, code, discount_type, discount_value, min_order,
  max_uses, used_count, expires_at, is_active

Reviews ────────────────────────────────────────────────
  id, user_id, order_id, rating, comment, is_approved,
  created_at

RestaurantSettings ─────────────────────────────────────
  id, key, value, updated_at
```

---

## 🔐 API Endpoints

### Auth
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/verify-email/:token
GET    /api/auth/me
```

### Menu
```
GET    /api/menu/categories
GET    /api/menu/items
GET    /api/menu/items/:id
GET    /api/menu/featured
GET    /api/menu/search?q=
```

### Orders
```
POST   /api/orders
GET    /api/orders/:id
GET    /api/orders/my-orders
PATCH  /api/orders/:id/status
```

### Payments
```
POST   /api/payments/create-intent
POST   /api/payments/confirm
POST   /api/payments/webhook
```

### Admin
```
GET    /api/admin/dashboard
CRUD   /api/admin/menu-items
CRUD   /api/admin/categories
GET    /api/admin/orders
PATCH  /api/admin/orders/:id
GET    /api/admin/users
GET    /api/admin/analytics
```

---

## 🚢 Deployment

### Frontend → Vercel

```bash
cd frontend
npx vercel --prod
```

Set environment variables in Vercel dashboard.

### Backend → Render

1. Create a new Web Service on Render
2. Connect GitHub repo, set root to `backend/`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add all environment variables

### MySQL → PlanetScale / AWS RDS

Use PlanetScale (free tier) or AWS RDS MySQL 8.0

---

## 🌐 Features

- ✅ Bilingual (EN/FR) menu
- ✅ Real-time order tracking
- ✅ Stripe secure payments
- ✅ JWT authentication
- ✅ Admin dashboard with analytics
- ✅ Image uploads via Cloudinary
- ✅ Email notifications
- ✅ Rate limiting & security headers
- ✅ Mobile-first responsive design
- ✅ Dark/Light mode
- ✅ SEO optimized
- ✅ WhatsApp integration
- ✅ Coupon/discount system

---

## 📞 Restaurant Info

**Pizza Mambo #5**
3583, Boul. St-Catherine Est (Près Joliette)
Montréal, QC

📞 514-374-3833
🌐 mambo5pizza.ca

Hours: 7 days • 10:00am – 1:00am

---

## 📄 License

MIT © 2024 Pizza Mambo #5
