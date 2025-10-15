
////////////////////////////////////////////////////////////////////////////

const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  productName: {           // اسم المنتج
    type: String,
    required: true,
    trim: true
  },
  productPrice: {          // سعر المنتج
    type: Number,
    required: true
  },
   quantity: {          // سعر المنتج
    type: Number,
    required: true
  },
  description: {    // وصف المنتج
    type: String,
    required: true,
    trim: true
  },
  
  category: {     // القسم (مرجع أو مجرد id)
    type: String,
    required: true
  },
  subcategory: {  // الفئة الفرعية (اختياري)
    type: String,
    required: true
  },
  images:[ {          // صورة المنتج (رابط)
    type: String,
    required: true
  },],
  popular:{
   type: Boolean,
   default:true,
  },
  recommend:{
   type: Boolean,
   default:false,
  },
    vendorId: {  // ✅ مضاف
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: true
  }
  
}, { timestamps: true });

module.exports = mongoose.model('Product', productSchema);
