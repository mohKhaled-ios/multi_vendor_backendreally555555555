

// const mongoose = require('mongoose');

// const paidOrderSchema = new mongoose.Schema({
//   orderId: {
//     type: String,
//     required: true,
//     unique: true
//   },
//   paymentIntentId: {
//     type: String,
//     required: true
//   },
//   amount: {
//     type: Number,
//     required: true
//   },
//   currency: {
//     type: String,
//     default: 'usd'
//   },
//   status: {
//     type: String,
//     enum: ['pending', 'succeeded', 'failed'],
//     default: 'pending'
//   },
//   orderDetails: {
//     type: Object,
//     required: true
//   },
//   customerEmail: {
//     type: String,
//     required: true
//   },
//   userId: {
//     type: mongoose.Schema.Types.ObjectId,
//     ref: 'User',
//     required: true
//   }
// }, { timestamps: true });

// // ✅ هنا نتاكد اننا نصدر الموديل بشكل صحيح
// module.exports = mongoose.model('PaidOrder', paidOrderSchema);


const mongoose = require('mongoose');

const paidOrderSchema = new mongoose.Schema({
  orderId: {
    type: String,
    required: true,
    unique: true
  },
  paymentIntentId: {
    type: String,
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'usd'
  },
  status: {
    type: String,
    enum: ['pending', 'succeeded', 'failed'],
    default: 'pending'
  },
  orderDetails: {
    type: Object,
    required: true
  },
  customerEmail: {
    type: String,
    required: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('PaidOrder', paidOrderSchema);
