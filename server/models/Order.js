const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema(
  {
    userId: String,
    cartId: String,
    
    // Cart Items with service
    cartItems: [
      {
        productId: String,
        title: String,
        image: String,
        price: String,
        quantity: Number,
        // Service Info if applicable
        serviceId: String,
        serviceType: String, // "Repair", "Installation", "Setup"
        servicePrice: Number,
        serviceDescription: String,
      },
    ],
    
    // Delivery Address
    addressInfo: {
      addressId: String,
      address: String,
      city: String,
      state: String,
      pincode: String,
      phone: String,
      notes: String,
      isDefault: Boolean,
    },
    
    // Service Booking Info (if service included)
    serviceBooking: {
      serviceId: String,
      serviceType: String,
      bookedDate: Date,
      preferredDate: Date,
      preferredTime: String,
      technician: String,
      status: String, // "Pending", "Scheduled", "In-Progress", "Completed"
      notes: String,
    },
    
    // Order Status
    orderStatus: {
      type: String,
      enum: [
        "Pending",
        "Processing",
        "Shipped",
        "Out for Delivery",
        "Delivered",
        "Cancelled",
        "Returned",
      ],
      default: "Pending",
    },
    
    // Payment Info
    paymentMethod: {
      type: String,
      enum: ["Credit Card", "Debit Card", "PayPal", "UPI", "Net Banking"],
    },
    paymentStatus: {
      type: String,
      enum: ["Pending", "Completed", "Failed", "Refunded"],
      default: "Pending",
    },
    totalAmount: Number,
    discount: Number,
    tax: Number,
    shippingCost: Number,
    paymentId: String,
    payerId: String,
    
    // Dates
    orderDate: {
      type: Date,
      default: Date.now,
    },
    expectedDeliveryDate: Date,
    orderUpdateDate: Date,
    
    // Seller Info
    sellerId: String,
    
    // Tracking
    trackingNumber: String,
    carrier: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Order", OrderSchema);