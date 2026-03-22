const express = require("express");
const router = express.Router();
const {
  getFilteredProducts,
  getProductDetails,
  getProductsByCategory,
  getPopularProducts,
  getNewArrivals,
  searchProducts,
} = require("../../controllers/shop/products-controller");

// Get all products with filters
router.get("/get", getFilteredProducts);

// Get product by ID
router.get("/get/:id", getProductDetails);

// Get products by category
router.get("/category/:category", getProductsByCategory);

// Get popular products
router.get("/popular", getPopularProducts);

// Get new arrivals
router.get("/new-arrivals", getNewArrivals);

// Search products
router.get("/search/:keyword", searchProducts);

module.exports = router;