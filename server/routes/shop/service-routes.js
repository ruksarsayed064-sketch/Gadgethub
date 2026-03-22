const express = require("express");
const router = express.Router();
const {
  getAvailableServices,
  getServiceById,
  getServicesByCategory,
  getAvailableTimeSlots,
  bookService,
} = require("../../controllers/shop/service-controller");

// Get all available services
router.get("/", getAvailableServices);

// Get service by ID
router.get("/:id", getServiceById);

// Get services by category
router.get("/category/:category", getServicesByCategory);

// Get available time slots
router.get("/slots/:serviceId", getAvailableTimeSlots);

// Book a service
router.post("/book", bookService);

module.exports = router;