// const express = require('express');
// const router = express.Router();
// const authMiddleware = require('../middleware/authMiddleware'); // تأكد من المسار الصحيح

// // GET: جلب عنوان الشحن الحالي
// router.get('/address', authMiddleware, async (req, res) => {
//   try {
//     const user = req.user;
//     const { state, city, locality } = user;
//     res.status(200).json({ state, city, locality });
//   } catch (e) {
//     res.status(500).json({ error: e.message });
//   }
// });

// // PUT: تحديث/حفظ عنوان الشحن
// router.put('/address', authMiddleware, async (req, res) => {
//   try {
//     const user = req.user;
//     const { state, city, locality } = req.body;

//     // تحقق بسيط
//     if (!state || !city || !locality) {
//       return res.status(400).json({ msg: 'state, city and locality are required' });
//     }

//     user.state = state.trim();
//     user.city = city.trim();
//     user.locality = locality.trim();

//     await user.save();

//     const { password, ...userWithoutPassword } = user._doc;
//     res.status(200).json({ msg: 'Shipping address updated', user: userWithoutPassword });
//   } catch (e) {
//     res.status(500).json({ error: e.message });
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');

// GET: جلب عنوان الشحن الحالي
router.get('/address', authMiddleware, async (req, res) => {
  try {
    const user = req.user;
    const { state, city, locality } = user;
    res.status(200).json({ state, city, locality });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// PUT: تحديث/حفظ عنوان الشحن
router.put('/address', authMiddleware, async (req, res) => {
  try {
    const user = req.user;
    const { state, city, locality } = req.body;

    if (!state || !city || !locality) {
      return res.status(400).json({ msg: 'state, city and locality are required' });
    }

    user.state = state.trim();
    user.city = city.trim();
    user.locality = locality.trim();

    await user.save();

    const { password, ...userWithoutPassword } = user._doc;
    res.status(200).json({ msg: 'Shipping address updated', user: userWithoutPassword });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

module.exports = router;