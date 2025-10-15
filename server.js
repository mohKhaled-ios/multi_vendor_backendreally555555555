
// const express = require('express');
// const dotenv = require('dotenv');
// const connectDB = require('./config/db');
// const cors = require('cors');
// const path = require('path');
// const fs = require('fs');

// dotenv.config();
// connectDB();

// const uploadFolder = path.join(__dirname, 'uploads/subcategories');
// if (!fs.existsSync(uploadFolder)) {
//     fs.mkdirSync(uploadFolder, { recursive: true });
// }

// const app = express();

// app.use(cors());

// // IMPORTANT: capture raw body buffer for stripe.webhooks.constructEvent
// // so we can later use req.rawBody in the webhook handler.
// app.use(express.json({
//   limit: '50mb',
//   verify: (req, res, buf) => {
//     // store raw buffer for routes that need it (Stripe webhook)
//     req.rawBody = buf;
//   }
// }));
// app.use(express.urlencoded({ limit: '50mb', extended: true }));

// app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// // استدعاء المسارات
// const authRoutes = require('./routes/auth');
// const bannerRoutes = require('./routes/bannerRoutes');
// const categoryRoutes = require('./routes/categoryRoutes');
// const subCategoryRoutes = require('./routes/subCategoryRoutes');
// const productRoutes = require('./routes/productRoutes');
// const reviewRoutes = require('./routes/reviewRoutes');
// const vendorAuthRoutes = require('./routes/vendorAuthRoutes');
// const orderRoutes = require('./routes/orderRoutes');
// const shippingAddressRoutes = require('./routes/shippingAddressRoutes');
// const paymentRoutes = require('./routes/paymentRoutes');

// // استخدام المسارات
// app.use('/api/auth', authRoutes);
// app.use('/api/banners', bannerRoutes);
// app.use('/api/categories', categoryRoutes);
// app.use('/api/subcategories', subCategoryRoutes);
// app.use('/api/products', productRoutes);
// app.use('/api/reviews', reviewRoutes);
// app.use('/api/vendor/auth', vendorAuthRoutes);
// app.use('/api/orders', orderRoutes);
// app.use('/api/user', shippingAddressRoutes);
// app.use('/api/payments', paymentRoutes);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// app.js
require('dotenv').config(); // ضروري أن يكون في أعلى الملف قبل استخدام process.env
const express = require('express');
const connectDB = require('./config/db');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

connectDB();

const uploadFolder = path.join(__dirname, 'uploads/subcategories');
if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder, { recursive: true });
}

const app = express();

app.use(cors());

// IMPORTANT: capture raw body buffer for stripe.webhooks.constructEvent
// so we can later use req.rawBody in the webhook handler if needed.
app.use(express.json({
  limit: '50mb',
  verify: (req, res, buf) => {
    // حفظ الـ raw buffer لراوتر الـ webhook أو أي راوتر يحتاجه
    req.rawBody = buf;
  }
}));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// simple config route to return publishable key for frontend (Flutter)
app.get('/config', (req, res) => {
  const publishableKey = process.env.STRIPE_PUBLISHABLE_KEY ? process.env.STRIPE_PUBLISHABLE_KEY.trim() : '';
  return res.json({ publishableKey });
});

// استدعاء المسارات
const authRoutes = require('./routes/auth');
const bannerRoutes = require('./routes/bannerRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const subCategoryRoutes = require('./routes/subCategoryRoutes');
const productRoutes = require('./routes/productRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const vendorAuthRoutes = require('./routes/vendorAuthRoutes');
const orderRoutes = require('./routes/orderRoutes');
const shippingAddressRoutes = require('./routes/shippingAddressRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

// استخدام المسارات
app.use('/api/auth', authRoutes);
app.use('/api/banners', bannerRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/subcategories', subCategoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/vendor/auth', vendorAuthRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/user', shippingAddressRoutes);
app.use('/api/payments', paymentRoutes);

// health check
app.get('/health', (req, res) => res.json({ status: 'ok' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
