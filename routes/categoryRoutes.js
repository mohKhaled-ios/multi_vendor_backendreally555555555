

const express = require('express');
const router = express.Router();
const multer = require('multer');
const Category = require('../models/category');

// إعداد multer لتخزين الصور في الذاكرة (وليس كملفات على القرص)
const storage = multer.memoryStorage();
const upload = multer({ storage });

/**
 * إضافة قسم جديد
 * يقبل الحقول:
 * - name (نص)
 * - image (صورة)
 * - banner (صورة)
 */
router.post(
  '/',
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'banner', maxCount: 1 },
  ]),
  async (req, res) => {
    try {
      const { name } = req.body;
      const image = req.files['image']?.[0];
      const banner = req.files['banner']?.[0];

      if (!name || !image || !banner) {
        return res.status(400).json({ message: 'الاسم والصور مطلوبة' });
      }

      // تحويل الصور إلى base64
      const imageBase64 = image.buffer.toString('base64');
      const bannerBase64 = banner.buffer.toString('base64');

      const newCategory = new Category({
        name,
        image: imageBase64,
        banner: bannerBase64,
      });

      await newCategory.save();
      res.status(201).json(newCategory);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'حدث خطأ أثناء إضافة القسم', error });
    }
  }
);

/**
 * جلب كل الأقسام
 */
router.get('/', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء جلب الأقسام', error });
  }
});

/**
 * حذف قسم بواسطة ID
 */
router.delete('/:id', async (req, res) => {
  try {
    const deletedCategory = await Category.findByIdAndDelete(req.params.id);

    if (!deletedCategory) {
      return res.status(404).json({ message: 'القسم غير موجود' });
    }

    res.json({ message: 'تم حذف القسم بنجاح' });
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء حذف القسم', error });
  }
});

module.exports = router;

