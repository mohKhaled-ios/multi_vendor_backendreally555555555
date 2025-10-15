// routes/vendorAuthRoutes.js
const express = require('express');
const vendorAuthRouter = express.Router();
const Vendor = require('../models/vendor'); // تأكد أن المسار صحيح
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'mySecretKey'; // الأفضل تخزين المفتاح في .env

// تسجيل بائع جديد
vendorAuthRouter.post('/signup', async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    const existingVendor = await Vendor.findOne({ email });
    if (existingVendor) {
      return res.status(400).json({ msg: 'Vendor with same email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    let vendor = new Vendor({
      fullname,
      email,
      password: hashedPassword,
      role: 'vendor',
    });

    vendor = await vendor.save();
    res.status(201).json({ vendor });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});
// ✅ جلب جميع الـ vendors
vendorAuthRouter.get('/all', async (req, res) => {
  try {
    // استبعاد الباسورد من النتيجة
    const vendors = await Vendor.find().select('-password');
    res.status(200).json(vendors);
  } catch (error) {
    res.status(500).json({
      msg: 'Server error while fetching vendors',
      error: error.message,
    });
  }
});

// تسجيل الدخول للبائع
vendorAuthRouter.post('/signin', async (req, res) => {
  try {
    const { email, password } = req.body;

    const vendor = await Vendor.findOne({ email });
    if (!vendor) {
      return res.status(400).json({ msg: 'Email is not registered' });
    }

    const isMatch = await bcrypt.compare(password, vendor.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid password' });
    }

    const token = jwt.sign({ id: vendor._id, role: vendor.role }, JWT_SECRET, {
      expiresIn: '7d',
    });

    const { password: _, ...vendorData } = vendor._doc;

    res.status(200).json({
      token,
      ...vendorData,
    });

  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = vendorAuthRouter;
