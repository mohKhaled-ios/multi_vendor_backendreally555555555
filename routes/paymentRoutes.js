
// const express = require('express');
// const router = express.Router();
// const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY ? process.env.STRIPE_SECRET_KEY.trim() : '');
// const PaidOrder = require('../models/paidOrder');
// const authMiddleware = require('../middleware/authMiddleware');

// if (!process.env.STRIPE_SECRET_KEY) {
//   console.warn('⚠️ STRIPE_SECRET_KEY is not set in .env');
// }

// // إنشاء دفع جديد
// router.post('/create-payment-intent', authMiddleware, async (req, res) => {
//   try {
//     let { amount, currency, orderDetails } = req.body;

//     // تأكد أن amount رقم صالح
//     amount = parseFloat(amount);
//     if (isNaN(amount) || amount <= 0) {
//       return res.status(400).json({ error: 'مبلغ غير صالح' });
//     }

//     // Stripe expects amount in the smallest currency unit (e.g., cents)
//     const amountInCents = Math.round(amount * 100);

//     const paymentIntent = await stripe.paymentIntents.create({
//       amount: amountInCents,
//       currency: currency || 'usd',
//       metadata: {
//         userId: req.user._id.toString(),
//         orderId: orderDetails ? orderDetails.orderId : ''
//       }
//     });

//     const paidOrder = new PaidOrder({
//       orderId: orderDetails ? orderDetails.orderId : null,
//       paymentIntentId: paymentIntent.id,
//       amount: amount,
//       currency: currency || 'usd',
//       orderDetails: orderDetails || {},
//       customerEmail: req.user.email,
//       userId: req.user._id
//     });

//     await paidOrder.save();

//     res.status(200).json({
//       clientSecret: paymentIntent.client_secret,
//       paymentIntentId: paymentIntent.id
//     });
//   } catch (error) {
//     console.error('خطأ في إنشاء الدفع:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // تأكيد نجاح الدفع (يمكن الاستغناء عنه إذا اعتمدت فقط على webhooks)
// router.post('/confirm-payment', authMiddleware, async (req, res) => {
//   try {
//     const { paymentIntentId } = req.body;
//     const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);

//     if (paymentIntent.status === 'succeeded') {
//       await PaidOrder.findOneAndUpdate(
//         { paymentIntentId },
//         { status: 'succeeded' }
//       );
//       res.status(200).json({ message: 'تم الدفع بنجاح' });
//     } else {
//       res.status(400).json({ error: 'لم يتم الدفع بعد' });
//     }
//   } catch (error) {
//     console.error('خطأ في تأكيد الدفع:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // جلب تاريخ المدفوعات
// router.get('/payment-history', authMiddleware, async (req, res) => {
//   try {
//     console.log('🔔 طلب جلب تاريخ المدفوعات وصل');
//     const payments = await PaidOrder.find({ userId: req.user._id }).sort({ createdAt: -1 });
//     res.status(200).json(payments);
//   } catch (error) {
//     console.error('❌ خطأ في جلب تاريخ المدفوعات:', error);
//     res.status(500).json({ error: error.message });
//   }
// });

// // webhook endpoint — استعمال req.rawBody الملتقط في app.js
// router.post('/webhook', async (req, res) => {
//   const sig = req.headers['stripe-signature'];
//   let event;

//   try {
//     const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ? process.env.STRIPE_WEBHOOK_SECRET.trim() : '';
//     if (!webhookSecret) {
//       console.warn('⚠️ STRIPE_WEBHOOK_SECRET not set — webhook signature will not be verified.');
//       // إذا لم يكن لديك secret، حاول parse من body (التصرف الاحتياطي — ليس مستحسن في الإنتاج)
//       event = req.body;
//     } else {
//       // استخدم req.rawBody (Buffer) الذي خزّنناه في app.js
//       event = stripe.webhooks.constructEvent(req.rawBody, sig, webhookSecret);
//     }
//   } catch (err) {
//     console.error('Webhook Error:', err.message);
//     return res.status(400).send(`Webhook Error: ${err.message}`);
//   }

//   // تعامل مع أنواع الأحداث
//   try {
//     switch (event.type) {
//       case 'payment_intent.succeeded': {
//         const paymentIntent = event.data.object;
//         await PaidOrder.findOneAndUpdate(
//           { paymentIntentId: paymentIntent.id },
//           { status: 'succeeded' }
//         );
//         break;
//       }
//       case 'payment_intent.payment_failed': {
//         const paymentIntent = event.data.object;
//         await PaidOrder.findOneAndUpdate(
//           { paymentIntentId: paymentIntent.id },
//           { status: 'failed' }
//         );
//         break;
//       }
//       default:
//         console.log(`Unhandled event type ${event.type}`);
//     }
//   } catch (err) {
//     console.error('Error handling webhook event:', err);
//     // لا تفشل الاستجابة حتى يتلقى Stripe 2xx؟
//     return res.status(500).send();
//   }

//   res.json({ received: true });
// });

// module.exports = router;
// routes/paymentRoutes.js
const express = require('express');
const router = express.Router();
const stripeKey = process.env.STRIPE_SECRET_KEY ? process.env.STRIPE_SECRET_KEY.trim() : '';
const stripe = require('stripe')(stripeKey);
const PaidOrder = require('../models/paidOrder');
const authMiddleware = require('../middleware/authMiddleware');

if (!stripeKey) {
  console.warn('⚠️ STRIPE_SECRET_KEY is not set or is empty. Check your .env');
}

// create payment intent
router.post('/create-payment-intent', authMiddleware, async (req, res) => {
  try {
    let { amount, currency, orderDetails } = req.body;
    amount = parseFloat(amount);
    if (isNaN(amount) || amount <= 0) {
      return res.status(400).json({ error: 'مبلغ غير صالح' });
    }
    const amountInCents = Math.round(amount * 100);

    const paymentIntent = await stripe.paymentIntents.create({
      amount: amountInCents,
      currency: currency || 'usd',
      metadata: {
        userId: req.user._id.toString(),
        orderId: orderDetails ? orderDetails.orderId : ''
      }
    });

    const paidOrder = new PaidOrder({
      orderId: orderDetails ? orderDetails.orderId : null,
      paymentIntentId: paymentIntent.id,
      amount: amount,
      currency: currency || 'usd',
      orderDetails: orderDetails || {},
      customerEmail: req.user.email,
      userId: req.user._id
    });

    await paidOrder.save();

    res.status(200).json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });
  } catch (error) {
    console.error('خطأ في إنشاء الدفع:', error);
    res.status(500).json({ error: error.message });
  }
});

// confirm payment (optional)
router.post('/confirm-payment', authMiddleware, async (req, res) => {
  try {
    const { paymentIntentId } = req.body;
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId);
    if (paymentIntent.status === 'succeeded') {
      await PaidOrder.findOneAndUpdate({ paymentIntentId }, { status: 'succeeded' });
      return res.status(200).json({ message: 'تم الدفع بنجاح' });
    }
    return res.status(400).json({ error: 'لم يتم الدفع بعد' });
  } catch (error) {
    console.error('خطأ في تأكيد الدفع:', error);
    res.status(500).json({ error: error.message });
  }
});

// payment history
router.get('/payment-history', authMiddleware, async (req, res) => {
  try {
    const payments = await PaidOrder.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (error) {
    console.error('❌ خطأ في جلب تاريخ المدفوعات:', error);
    res.status(500).json({ error: error.message });
  }
});

// webhook endpoint -> use express.raw for this specific route
router.post('/webhook', express.raw({ type: 'application/json' }), async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET ? process.env.STRIPE_WEBHOOK_SECRET.trim() : '';

  let event;
  try {
    if (!webhookSecret) {
      console.warn('⚠️ STRIPE_WEBHOOK_SECRET not set — handling webhook without signature verification');
      event = JSON.parse(req.body.toString()); // fallback (not recommended for prod)
    } else {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    }
  } catch (err) {
    console.error('Webhook Error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded': {
        const paymentIntent = event.data.object;
        await PaidOrder.findOneAndUpdate({ paymentIntentId: paymentIntent.id }, { status: 'succeeded' });
        break;
      }
      case 'payment_intent.payment_failed': {
        const paymentIntent = event.data.object;
        await PaidOrder.findOneAndUpdate({ paymentIntentId: paymentIntent.id }, { status: 'failed' });
        break;
      }
      default:
        console.log(`Unhandled event type ${event.type}`);
    }
  } catch (err) {
    console.error('Error handling webhook event:', err);
    return res.status(500).send();
  }

  res.json({ received: true });
});

module.exports = router;
