const Service = require("../../models/service");
const Order = require("../../models/Order");

// Get all available services
const getAvailableServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true });

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get service by ID
const getServiceById = async (req, res) => {
  try {
    const { id } = req.params;
    const service = await Service.findById(id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      data: service,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get services by category
const getServicesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const services = await Service.find({ category, isActive: true });

    res.status(200).json({
      success: true,
      data: services,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get available time slots for a service
const getAvailableTimeSlots = async (req, res) => {
  try {
    const { serviceId } = req.params;
    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    res.status(200).json({
      success: true,
      data: service.timeSlots,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Book a service
const bookService = async (req, res) => {
  try {
    const { userId, serviceId, preferredDate, preferredTime, addressInfo } = req.body;

    const service = await Service.findById(serviceId);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: "Service not found",
      });
    }

    const newOrder = new Order({
      userId,
      cartItems: [],
      serviceBooking: {
        serviceId,
        serviceType: service.serviceType,
        preferredDate,
        preferredTime,
        status: "Pending",
      },
      addressInfo,
      totalAmount: service.basePrice,
      paymentStatus: "Pending",
      orderStatus: "Pending",
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Service booked successfully",
      data: newOrder,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getAvailableServices,
  getServiceById,
  getServicesByCategory,
  getAvailableTimeSlots,
  bookService,
};