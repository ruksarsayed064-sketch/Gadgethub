const mongoose = require("mongoose");

const ServiceSchema = new mongoose.Schema(
  {
    serviceName: {
      type: String,
      required: true,
    },
    serviceType: {
      type: String,
      enum: ["Repair", "Installation", "Setup", "Maintenance", "Troubleshooting"],
      required: true,
    },
    description: String,
    category: {
      type: String,
      enum: [
        "Smartphones",
        "Laptops",
        "Tablets",
        "Smart Home",
        "Wearables",
        "Audio",
        "Gaming",
      ],
    },
    basePrice: {
      type: Number,
      required: true,
    },
    estimatedDuration: String, // e.g., "30 mins", "1 hour"
    availability: {
      monday: Boolean,
      tuesday: Boolean,
      wednesday: Boolean,
      thursday: Boolean,
      friday: Boolean,
      saturday: Boolean,
      sunday: Boolean,
    },
    timeSlots: [
      {
        startTime: String,
        endTime: String,
        capacity: Number,
      },
    ],
    technician: String,
    technicianRating: Number,
    warranty: String,
    image: String,
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Service", ServiceSchema);