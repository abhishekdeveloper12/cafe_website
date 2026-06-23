const express = require('express');
const Review = require('../models/Review');
const MenuItem = require('../models/MenuItem');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Create review
router.post('/', auth, async (req, res) => {
  try {
    const { menuItem, rating, comment, images } = req.body;

    const review = new Review({
      user: req.user._id,
      menuItem,
      rating,
      comment,
      images,
    });

    await review.save();

    // Update menu item rating
    const menuItemDoc = await MenuItem.findById(menuItem);
    const reviews = await Review.find({ menuItem });
    const avgRating = reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
    
    menuItemDoc.rating = Math.round(avgRating * 10) / 10;
    menuItemDoc.reviewCount = reviews.length;
    await menuItemDoc.save();

    res.status(201).json(review);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get reviews for menu item
router.get('/menu/:menuItemId', async (req, res) => {
  try {
    const reviews = await Review.find({ menuItem: req.params.menuItemId })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user reviews
router.get('/my-reviews', auth, async (req, res) => {
  try {
    const reviews = await Review.find({ user: req.user._id })
      .populate('menuItem', 'name image')
      .sort({ createdAt: -1 });
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
