const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  getProductsByCategory,
  getFeaturedProducts,
  getBestsellerProducts,
  getNewArrivals,
  createProduct,
  updateProduct,
  deleteProduct,
  createProductReview,
  getCategories,
  getBrands
} = require('../controllers/productController');
const { protect, admin } = require('../middleware/auth');

// PUBLIC APIS (No login required)
router.route('/')
  .get(getProducts)
  .post(protect, admin, createProduct);

// Get featured products
router.get('/featured', getFeaturedProducts);

// Get bestseller products
router.get('/bestsellers', getBestsellerProducts);

// Get new arrivals
router.get('/new', getNewArrivals);

// Get all categories
router.get('/categories', getCategories);

// Get all brands
router.get('/brands', getBrands);

// Get products by category
router.get('/category/:category', getProductsByCategory);

// Single product routes
router.route('/:id')
  .get(getProductById)
  .put(protect, admin, updateProduct)
  .delete(protect, admin, deleteProduct);

// Product reviews
router.route('/:id/reviews')
  .post(protect, createProductReview);

module.exports = router;