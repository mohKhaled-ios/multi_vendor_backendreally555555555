// const mongoose = require('mongoose');

// const orderSchema = new mongoose.Schema({
//   fullName: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   email: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   state: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   city: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   locality: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   productName: {
//     type: String,
//     required: true,
//     trim: true
//   },
//    productId: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   category: {
//     type: String,
//     required: true,
//     trim: true
//   },
//   quantity: {
//     type: Number,
//     required: true,
//     min: 1
//   },
//   productImage: {
//     type: String, // يمكن أن يكون Base64 أو رابط URL
//     required: true
//   },
//     productPrice: {
//     type: String, // يمكن أن يكون Base64 أو رابط URL
//     required: true
//   },

//   buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
//   vendorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Vendor', required: true },
//   orderDate: {
//     type: Date,
//     default: Date.now
//   },
//   status: {
//     type: String,
//     enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
//     default: 'pending'
//   }
// ,
//   paymentStatus: {
//   type: String,
//   enum: ['pending', 'paid', 'failed', 'refunded'],
//   default: 'pending'
// }
// });

// module.exports = mongoose.model('Order', orderSchema);
const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    trim: true
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  city: {
    type: String,
    required: true,
    trim: true
  },
  locality: {
    type: String,
    required: true,
    trim: true
  },
  productName: {
    type: String,
    required: true,
    trim: true
  },
  productId: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 1
  },
  productImage: {
    type: String,
    required: true
  },
  productPrice: {
    type: String,
    required: true
  },
  buyerId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'User', 
    required: true 
  },
  vendorId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Vendor', 
    required: true 
  },
  orderDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'failed', 'refunded'],
    default: 'pending'
  }
});

module.exports = mongoose.model('Order', orderSchema);