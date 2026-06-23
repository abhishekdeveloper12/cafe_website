const mongoose = require('mongoose');

const menuItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    enum: ['coffee', 'tea', 'desserts', 'breakfast'],
  },
  price: {
    type: Number,
    required: true,
  },
  originalPrice: {
    type: Number,
  },
  image: {
    type: String,
    required: true,
  },
  images: [{
    type: String,
  }],
  ingredients: [{
    type: String,
  }],
  nutrition: {
    calories: Number,
    protein: String,
    carbs: String,
    fat: String,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  isSignature: {
    type: Boolean,
    default: false,
  },
  isAvailable: {
    type: Boolean,
    default: true,
  },
  preparationTime: {
    type: Number, // in minutes
  },
  rating: {
    type: Number,
    default: 0,
  },
  reviewCount: {
    type: Number,
    default: 0,
  },
  tags: [{
    type: String,
  }],
  allergens: [{
    type: String,
  }],
}, {
  timestamps: true,
});

module.exports = mongoose.model('MenuItem', menuItemSchema);
