const express = require("express");
const router = express.Router();
const {
  addToCart,
  fetchCartItems,
  deleteCartItem,
  updateCartItemQty,
  addServiceToCart,
} = require("../../controllers/shop/cart-controller");

// Add product to cart
router.post("/add", addToCart);

// Fetch cart items
router.get("/:userId", fetchCartItems);

// Delete cart item
router.delete("/:userId/:productId", deleteCartItem);

// Update quantity
router.put("/update-qty", updateCartItemQty);

// Add service to cart
router.post("/add-service", addServiceToCart);

module.exports = router;