const express = require("express");

const {
  createOrder,
  getAllOrdersByUser,
  getOrderById,
  updateOrderStatus,
} = require("../../controllers/shop/order-controller");

const router = express.Router();

router.post("/create", createOrder);
router.post("/capture", updateOrderStatus);
router.get("/list/:userId", getAllOrdersByUser);
router.get("/details/:id", getOrderById);

module.exports = router;

