const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema({
    buryId: {
    type: String,
    required: true
  },
   email: {
    type: String,
    required: true
  },
   fullName: {
    type: String,
    required: true
  },
  
    productId: {
    type: String,
    required: true,
    trim: true
  },
  
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  review: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Review', reviewSchema);
