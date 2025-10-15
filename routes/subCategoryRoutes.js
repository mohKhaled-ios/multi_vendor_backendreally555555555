
const express = require('express');
const router = express.Router();
const SubCategory = require('../models/subCategory');
const multer = require('multer');
const path = require('path');

// إعداد تخزين الصور باستخدام multer
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/subcategories'); // المسار الذي تحفظ فيه الصور
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + '-' + file.originalname;
    cb(null, uniqueName);
  }
});

const upload = multer({ storage });

// ➕ إنشاء فئة فرعية جديدة (مع رفع صورة)
router.post('/', upload.single('image'), async (req, res) => {
  try {
    const { categoryId, categoryname, subcategoryname } = req.body;
    const image = req.file ? `/uploads/subcategories/${req.file.filename}` : null;

    if (!categoryId || !categoryname || !subcategoryname || !image) {
      return res.status(400).json({ message: 'جميع الحقول مطلوبة مع الصورة' });
    }

    const newSubCategory = new SubCategory({
      categoryId,
      categoryname,
      subcategoryname,
      image
    });

    await newSubCategory.save();
    res.status(201).json(newSubCategory);
  } catch (error) {
    res.status(500).json({ message: 'فشل في إنشاء الفئة الفرعية', error });
  }
});

// ✏️ تعديل فئة فرعية (مع إمكانية تعديل الصورة)
router.put('/:id', upload.single('image'), async (req, res) => {
  try {
    const { categoryId, categoryname, subcategoryname } = req.body;
    const image = req.file ? `/uploads/subcategories/${req.file.filename}` : undefined;

    const updateData = {
      categoryId,
      categoryname,
      subcategoryname,
    };

    if (image) {
      updateData.image = image;
    }

    const updatedSubCategory = await SubCategory.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedSubCategory) {
      return res.status(404).json({ message: 'الفئة الفرعية غير موجودة' });
    }

    res.json(updatedSubCategory);
  } catch (error) {
    res.status(500).json({ message: 'فشل في تعديل الفئة الفرعية', error });
  }
});


// باقي الراوترات كما هي:
router.get('/', async (req, res) => {
  try {
    const subCategories = await SubCategory.find();
    res.json(subCategories);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب الفئات الفرعية', error });
  }
});

router.get('/category/:categoryname', async (req, res) => {
  try {
    const subCategories = await SubCategory.find({ categoryname: req.params.categoryname });
    res.json(subCategories);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب الفئات الفرعية حسب القسم', error });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const deleted = await SubCategory.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'الفئة الفرعية غير موجودة' });
    }
    res.json({ message: 'تم حذف الفئة الفرعية بنجاح' });
  } catch (error) {
    res.status(500).json({ message: 'فشل في حذف الفئة الفرعية', error });
  }
});

module.exports = router;

