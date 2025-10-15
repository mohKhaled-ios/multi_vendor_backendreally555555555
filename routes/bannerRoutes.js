




const express = require('express');
const router = express.Router();
const Banner = require('../models/banners');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

// إنشاء مجلد banners إذا لم يكن موجودًا
const bannersDir = path.join(__dirname, '..', 'uploads', 'banners');
if (!fs.existsSync(bannersDir)) {
  fs.mkdirSync(bannersDir, { recursive: true });
}

// إعداد التخزين
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, bannersDir);
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// رفع بانر
router.post('/', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'الصورة مطلوبة' });
    }

    const imageUrl = `/uploads/banners/${req.file.filename}`;
    const newBanner = new Banner({ image: imageUrl });
    await newBanner.save();

    res.status(201).json(newBanner);
  } catch (error) {
    console.error('❌ خطأ أثناء رفع البانر:', error);
    res.status(500).json({ message: 'حدث خطأ أثناء رفع البانر', error });
  }
});

// جلب البانرات
router.get('/', async (req, res) => {
  try {
    const banners = await Banner.find().sort({ createdAt: -1 });
    res.json(banners);
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء جلب البانرات', error });
  }
});

// حذف بانر
router.delete('/:id', async (req, res) => {
  try {
    const deletedBanner = await Banner.findByIdAndDelete(req.params.id);
    if (!deletedBanner) {
      return res.status(404).json({ message: 'البانر غير موجود' });
    }

    res.json({ message: 'تم حذف البانر بنجاح' });
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء حذف البانر', error });
  }
});

module.exports = router;

