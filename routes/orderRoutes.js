// const express = require('express');
// const router = express.Router();
// const Order = require('../models/order');

// // ➕ إنشاء طلب جديد
// router.post('/', async (req, res) => {
//   try {
//     const {
//       fullName,
//       email,
//       state,
//       city,
//       locality,
//       productName,
//       productId, // ✅ إضافة الـ productId
//       category,
//       quantity,
//       productImage,
//       productPrice,
//       buyerId,
//       vendorId
//     } = req.body;

//     // التحقق من القيم المطلوبة
//     if (
//       !fullName || !email || !state || !city || !locality ||
//       !productName || !productId || !category || !quantity ||
//       !productImage || !productPrice || !buyerId || !vendorId
//     ) {
//       return res.status(400).json({ message: 'جميع الحقول مطلوبة' });
//     }

//     const newOrder = new Order({
//       fullName,
//       email,
//       state,
//       city,
//       locality,
//       productName,
//       productId, // ✅ حفظه في الداتابيس
//       category,
//       quantity,
//       productImage,
//       productPrice,
//       buyerId,
//       vendorId
//     });

//     await newOrder.save();
//     res.status(201).json(newOrder);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في إنشاء الطلب', error: error.message });
//   }
// });

// // 📦 جلب كل الطلبات (الأحدث أولًا)
// router.get('/', async (req, res) => {
//   try {
//     const orders = await Order.find().sort({ orderDate: -1 });
//     res.json(orders);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في جلب الطلبات', error: error.message });
//   }
// });

// // 📦 جلب الطلبات حسب buyerId
// router.get('/buyer/:buyerId', async (req, res) => {
//   try {
//     const orders = await Order.find({ buyerId: req.params.buyerId }).sort({ orderDate: -1 });
//     res.json(orders);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في جلب الطلبات', error: error.message });
//   }
// });

// // 📦 جلب الطلبات حسب vendorId
// router.get('/vendor/:vendorId', async (req, res) => {
//   try {
//     const orders = await Order.find({ vendorId: req.params.vendorId }).sort({ orderDate: -1 });
//     res.json(orders);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في جلب الطلبات', error: error.message });
//   }
// });

// // ✏️ تعديل حالة الطلب
// router.put('/:id/status', async (req, res) => {
//   try {
//     const { status } = req.body;
//     if (!status) {
//       return res.status(400).json({ message: 'يجب إرسال الحالة الجديدة' });
//     }

//     const updatedOrder = await Order.findByIdAndUpdate(
//       req.params.id,
//       { status },
//       { new: true }
//     );

//     if (!updatedOrder) {
//       return res.status(404).json({ message: 'الطلب غير موجود' });
//     }

//     res.json(updatedOrder);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في تعديل حالة الطلب', error: error.message });
//   }
// });

// // ❌ حذف طلب
// router.delete('/:id', async (req, res) => {
//   try {
//     const deleted = await Order.findByIdAndDelete(req.params.id);
//     if (!deleted) {
//       return res.status(404).json({ message: 'الطلب غير موجود' });
//     }
//     res.json({ message: 'تم حذف الطلب بنجاح' });
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في حذف الطلب', error: error.message });
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const Order = require('../models/order');

// ➕ إنشاء طلب جديد
router.post('/', async (req, res) => {
  try {
    const {
      fullName,
      email,
      state,
      city,
      locality,
      productName,
      productId,
      category,
      quantity,
      productImage,
      productPrice,
      buyerId,
      vendorId
    } = req.body;

    // التحقق من القيم المطلوبة
    if (
      !fullName || !email || !state || !city || !locality ||
      !productName || !productId || !category || !quantity ||
      !productImage || !productPrice || !buyerId || !vendorId
    ) {
      return res.status(400).json({ message: 'جميع الحقول مطلوبة' });
    }

    const newOrder = new Order({
      fullName,
      email,
      state,
      city,
      locality,
      productName,
      productId,
      category,
      quantity,
      productImage,
      productPrice,
      buyerId,
      vendorId
    });

    await newOrder.save();
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: 'فشل في إنشاء الطلب', error: error.message });
  }
});

// 📦 جلب كل الطلبات (الأحدث أولًا)
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find().sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب الطلبات', error: error.message });
  }
});

// 📦 جلب الطلبات حسب buyerId
router.get('/buyer/:buyerId', async (req, res) => {
  try {
    const orders = await Order.find({ buyerId: req.params.buyerId }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب الطلبات', error: error.message });
  }
});

// 📦 جلب الطلبات حسب vendorId
router.get('/vendor/:vendorId', async (req, res) => {
  try {
    const orders = await Order.find({ vendorId: req.params.vendorId }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب الطلبات', error: error.message });
  }
});

// ✏️ تعديل حالة الطلب
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) {
      return res.status(400).json({ message: 'يجب إرسال الحالة الجديدة' });
    }

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: 'فشل في تعديل حالة الطلب', error: error.message });
  }
});

// ❌ حذف طلب
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'الطلب غير موجود' });
    }
    res.json({ message: 'تم حذف الطلب بنجاح' });
  } catch (error) {
    res.status(500).json({ message: 'فشل في حذف الطلب', error: error.message });
  }
});

module.exports = router;