// const express = require('express');
// const router = express.Router();
// const Product = require('../models/product');
// const Review = require('../models/review'); 

// // ➕ إضافة منتج جديد
// router.post('/', async (req, res) => {
//   try {
//    const { productName, productPrice, quantity, description, category, subcategory, images, popular, recommend, vendorId } = req.body;

// if (!productName || !productPrice || !quantity || !description || !category || !subcategory || !images || !vendorId) {
//   return res.status(400).json({ message: 'يرجى ملء جميع الحقول المطلوبة' });
// }

// const newProduct = new Product({
//   productName,
//   productPrice,
//   quantity,
//   description,
//   category,
//   subcategory,
//   images,
//   popular: popular ?? true,
//   recommend: recommend ?? false,
//   vendorId
// });

//      await newProduct.save();
//      res.status(201).json(newProduct);

//    } catch (error) {
//      res.status(500).json({ message: 'فشل في إضافة المنتج', error });
//  }
//  });

// // // 📥 جلب كل المنتجات
//  router.get('/', async (req, res) => {
//   try {
//      const products = await Product.find();
//     res.json(products);
//   } catch (error) {
//      res.status(500).json({ message: 'فشل في جلب المنتجات', error });
//    }
//  });
 
// // 📥 جلب المنتجات الأعلى تقييمًا
// router.get('/top-rated', async (req, res) => {
//   try {
//     const topRated = await Review.aggregate([
//       {
//         $group: {
//           _id: "$productId",
//           averageRating: { $avg: "$rating" },
//           totalReviews: { $sum: 1 }
//         }
//       },
//       {
//         $sort: { averageRating: -1, totalReviews: -1 }
//       },
//       {
//         $limit: 10 // هات 10 منتجات فقط
//       },
//       {
//         $lookup: {
//           from: "products", // اسم كولكشن المنتج
//           localField: "_id",
//           foreignField: "_id",
//           as: "product"
//         }
//       },
//       { $unwind: "$product" },
//       {
//         $project: {
//           _id: 0,
//           productId: "$product._id",
//           productName: "$product.productName",
//           images: "$product.images",
//           averageRating: { $round: ["$averageRating", 1] },
//           totalReviews: 1
//         }
//       }
//     ]);

//     res.status(200).json(topRated);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'حدث خطأ أثناء جلب المنتجات الأعلى تقييمًا', error });
//   }
// });

// // 📥 جلب منتج واحد بالـ ID
// router.get('/:id', async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id);
//     if (!product) return res.status(404).json({ message: 'المنتج غير موجود' });
//     res.json(product);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في جلب المنتج', error });
//   }
// });

// // ✏️ تعديل منتج
// router.put('/:id', async (req, res) => {
//   try {
//     const { productName, productPrice, quantity, description, category, subcategory, images, popular, recommend } = req.body;

//     const updatedProduct = await Product.findByIdAndUpdate(
//       req.params.id,
//       { productName, productPrice, quantity, description, category, subcategory, images, popular, recommend },
//       { new: true }
//     );

//     if (!updatedProduct) return res.status(404).json({ message: 'المنتج غير موجود' });

//     res.json(updatedProduct);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في تعديل المنتج', error });
//   }
// });
// // 📥 جلب المنتجات المرتبطة بناءً على subcategory
// router.get('/related/:id', async (req, res) => {
//   try {
//     const productId = req.params.id;

//     // ✅ البحث عن المنتج الأصلي
//     const product = await Product.findById(productId);
//     if (!product) {
//       return res.status(404).json({ message: 'المنتج غير موجود' });
//     }

//     // ✅ البحث عن منتجات لها نفس subcategory مع استثناء المنتج الأصلي
//     const relatedProducts = await Product.find({
//       subcategory: product.subcategory,
//       _id: { $ne: product._id }
//     });

//     res.status(200).json(relatedProducts);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'حدث خطأ أثناء جلب المنتجات المرتبطة', error });
//   }
// });

// // 📥 جلب المنتجات حسب subcategory
// router.get('/subcategory/:subcategoryName', async (req, res) => {
//   try {
//     const { subcategoryName } = req.params;

//     // البحث عن كل المنتجات اللي ليها نفس subcategory
//     const productsBySubcategory = await Product.find({ subcategory: subcategoryName });

//     if (!productsBySubcategory || productsBySubcategory.length === 0) {
//       return res.status(404).json({ message: 'لا توجد منتجات في هذه الفئة الفرعية' });
//     }

//     res.status(200).json(productsBySubcategory);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'فشل في جلب المنتجات حسب الفئة الفرعية', error });
//   }
// });

// // 📥 البحث المتقدم عن المنتجات بالاسم أو الوصف (Regex)
// router.get('/search', async (req, res) => {
//   try {
//     const { keyword } = req.query;

//     if (!keyword) {
//       return res.status(400).json({ message: 'يرجى إدخال كلمة للبحث' });
//     }

//     // ✅ البحث باستخدام Regex في productName و description (غير حساس لحالة الأحرف)
//     const products = await Product.find({
//       $or: [
//         { productName: { $regex: keyword, $options: 'i' } },
//         { description: { $regex: keyword, $options: 'i' } }
//       ]
//     });

//     if (!products || products.length === 0) {
//       return res.status(404).json({ message: 'لم يتم العثور على منتجات مطابقة' });
//     }

//     res.status(200).json(products);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ message: 'فشل في البحث عن المنتجات', error });
//   }
// });

// router.get('/popular/list', async (req, res) => {
//   try {
//     const popularProducts = await Product.find({ popular: true });
//     res.json(popularProducts);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في جلب المنتجات الشعبية', error });
//   }
// });
// // جلب المنتجات الموصى بها (recommend = true)
// router.get('/recommended/list', async (req, res) => {
//   try {
//     const recommendedProducts = await Product.find({ recommend: true });
//     res.status(200).json(recommendedProducts);
//   } catch (error) {
//     res.status(500).json({ message: 'حدث خطأ أثناء جلب المنتجات الموصى بها', error });
//   }
// });

// // 🗑️ حذف منتج
// router.delete('/:id', async (req, res) => {
//   try {
//     const deleted = await Product.findByIdAndDelete(req.params.id);
//     if (!deleted) return res.status(404).json({ message: 'المنتج غير موجود' });

//     res.json({ message: 'تم حذف المنتج بنجاح' });
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في حذف المنتج', error });
//   }
// });


// // 📦 جلب المنتجات حسب اسم القسم
// router.get('/category/:categoryName', async (req, res) => {
//   try {
//     const { categoryName } = req.params;

//     const productsByCategory = await Product.find({ category: categoryName,popular:true });

//     if (!productsByCategory || productsByCategory.length === 0) {
//       return res.status(404).json({ message: 'لا توجد منتجات في هذا القسم' });
//     }

//     res.status(200).json(productsByCategory);
//   } catch (error) {
//     res.status(500).json({ message: 'فشل في جلب المنتجات حسب القسم', error });
//   }
// });
  




// module.exports = router;
const express = require('express');
const router = express.Router();
const Product = require('../models/product');
const Review = require('../models/review');

// ➕ إضافة منتج جديد
router.post('/', async (req, res) => {
  try {
    const { productName, productPrice, quantity, description, category, subcategory, images, popular, recommend, vendorId } = req.body;

    if (!productName || !productPrice || !quantity || !description || !category || !subcategory || !images || !vendorId) {
      return res.status(400).json({ message: 'يرجى ملء جميع الحقول المطلوبة' });
    }

    const newProduct = new Product({
      productName,
      productPrice,
      quantity,
      description,
      category,
      subcategory,
      images,
      popular: popular ?? true,
      recommend: recommend ?? false,
      vendorId
    });

    await newProduct.save();
    res.status(201).json(newProduct);

  } catch (error) {
    res.status(500).json({ message: 'فشل في إضافة المنتج', error });
  }
});

// 📥 جلب كل المنتجات
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب المنتجات', error });
  }
});

// 📥 البحث المتقدم عن المنتجات بالاسم أو الوصف (Regex)
router.get('/search', async (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword) {
      return res.status(400).json({ message: 'يرجى إدخال كلمة للبحث' });
    }

    const products = await Product.find({
      $or: [
        { productName: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } }
      ]
    });

    if (!products || products.length === 0) {
      return res.status(404).json({ message: 'لم يتم العثور على منتجات مطابقة' });
    }

    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'فشل في البحث عن المنتجات', error });
  }
});

// 📥 جلب المنتجات الأعلى تقييمًا
router.get('/top-rated', async (req, res) => {
  try {
    const topRated = await Review.aggregate([
      {
        $group: {
          _id: "$productId",
          averageRating: { $avg: "$rating" },
          totalReviews: { $sum: 1 }
        }
      },
      { $sort: { averageRating: -1, totalReviews: -1 } },
      { $limit: 10 },
      {
        $lookup: {
          from: "products",
          localField: "_id",
          foreignField: "_id",
          as: "product"
        }
      },
      { $unwind: "$product" },
      {
        $project: {
          _id: 0,
          productId: "$product._id",
          productName: "$product.productName",
          images: "$product.images",
          averageRating: { $round: ["$averageRating", 1] },
          totalReviews: 1
        }
      }
    ]);

    res.status(200).json(topRated);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'حدث خطأ أثناء جلب المنتجات الأعلى تقييمًا', error });
  }
});

// 📥 جلب المنتجات المرتبطة بناءً على subcategory
router.get('/related/:id', async (req, res) => {
  try {
    const productId = req.params.id;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'المنتج غير موجود' });

    const relatedProducts = await Product.find({
      subcategory: product.subcategory,
      _id: { $ne: product._id }
    });

    res.status(200).json(relatedProducts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'حدث خطأ أثناء جلب المنتجات المرتبطة', error });
  }
});

// 📥 جلب المنتجات حسب subcategory
router.get('/subcategory/:subcategoryName', async (req, res) => {
  try {
    const { subcategoryName } = req.params;
    const productsBySubcategory = await Product.find({ subcategory: subcategoryName });

    if (!productsBySubcategory || productsBySubcategory.length === 0) {
      return res.status(404).json({ message: 'لا توجد منتجات في هذه الفئة الفرعية' });
    }

    res.status(200).json(productsBySubcategory);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'فشل في جلب المنتجات حسب الفئة الفرعية', error });
  }
});

// 📥 المنتجات الشعبية
router.get('/popular/list', async (req, res) => {
  try {
    const popularProducts = await Product.find({ popular: true });
    res.json(popularProducts);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب المنتجات الشعبية', error });
  }
});

// 📥 المنتجات الموصى بها
router.get('/recommended/list', async (req, res) => {
  try {
    const recommendedProducts = await Product.find({ recommend: true });
    res.status(200).json(recommendedProducts);
  } catch (error) {
    res.status(500).json({ message: 'حدث خطأ أثناء جلب المنتجات الموصى بها', error });
  }
});

// 📦 جلب المنتجات حسب اسم القسم
router.get('/category/:categoryName', async (req, res) => {
  try {
    const { categoryName } = req.params;
    const productsByCategory = await Product.find({ category: categoryName, popular: true });

    if (!productsByCategory || productsByCategory.length === 0) {
      return res.status(404).json({ message: 'لا توجد منتجات في هذا القسم' });
    }

    res.status(200).json(productsByCategory);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب المنتجات حسب القسم', error });
  }
});

// 📥 جلب منتج واحد بالـ ID (بعد كل الراوتات الأخرى لتجنب التعارض)
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'المنتج غير موجود' });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: 'فشل في جلب المنتج', error });
  }
});

// ✏️ تعديل منتج
router.put('/:id', async (req, res) => {
  try {
    const { productName, productPrice, quantity, description, category, subcategory, images, popular, recommend } = req.body;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      { productName, productPrice, quantity, description, category, subcategory, images, popular, recommend },
      { new: true }
    );

    if (!updatedProduct) return res.status(404).json({ message: 'المنتج غير موجود' });
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: 'فشل في تعديل المنتج', error });
  }
});

// 🗑️ حذف منتج
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'المنتج غير موجود' });
    res.json({ message: 'تم حذف المنتج بنجاح' });
  } catch (error) {
    res.status(500).json({ message: 'فشل في حذف المنتج', error });
  }
});

module.exports = router;
