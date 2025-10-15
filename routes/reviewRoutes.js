const express = require('express');
const router = express.Router();
const Review = require('../models/review');

// ➕ إضافة تقييم جديد
router.post('/add', async (req, res) => {
  try {
    const { buryId, email, fullName, productId, rating, review } = req.body;

    const newReview = new Review({
      buryId,
      email,
      fullName,
      productId,
      rating,
      review
    });

    await newReview.save();
    res.status(201).json({ message: 'تم إضافة التقييم بنجاح', review: newReview });
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء إضافة التقييم', error });
  }
});
// 📋 جلب كل التقييمات في النظام
 
router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find();
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء جلب كل التقييمات', error });
  }
});

// 📦 جلب كل التقييمات الخاصة بمنتج معين
router.get('/product/:productId', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 });
    res.status(200).json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء جلب التقييمات', error });
  }
});

// ⭐ حساب متوسط التقييم لمنتج معين
router.get('/product/:productId/average', async (req, res) => {
  try {
    const reviews = await Review.find({ productId: req.params.productId });

    if (reviews.length === 0) {
      return res.status(200).json({ averageRating: 0, totalReviews: 0 });
    }

    const totalRating = reviews.reduce((sum, r) => sum + r.rating, 0);
    const average = totalRating / reviews.length;

    res.status(200).json({
      averageRating: average.toFixed(1),
      totalReviews: reviews.length
    });
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء حساب متوسط التقييم', error });
  }
});

module.exports = router;
