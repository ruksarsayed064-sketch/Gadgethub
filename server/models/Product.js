const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
  {
    // Product Basic Info
    title: {
      type: String,
      required: true,
    },
    description: String,
    longDescription: String,
    image: String,
    images: [String], // Multiple images for gallery
    
    // Categorization for Gadget Store
    category: {
      type: String,
      enum: [
        "Smartphones",
        "Laptops",
        "Tablets",
        "Accessories",
        "Smart Home",
        "Wearables",
        "Gaming",
        "Audio",
      ],
      required: true,
    },
    subCategory: String, // e.g., "Phone Chargers", "Screen Protectors"
    brand: {
      type: String,
      required: true,
    },
    
    // Pricing & Inventory
    price: {
      type: Number,
      required: true,
    },
    salePrice: Number,
    discount: Number, // Discount percentage
    totalStock: {
      type: Number,
      required: true,
    },
    
    // Product Specifications
    specifications: {
      color: String,
      size: String,
      weight: String,
      warranty: String, // e.g., "1 Year"
      model: String,
      processor: String, // For laptops/phones
      ram: String, // For laptops/phones
      storage: String, // For laptops/phones
      battery: String,
      display: String,
      camera: String,
    },
    
    // Ratings & Reviews
    averageReview: {
      type: Number,
      default: 0,
    },
    totalReviews: {
      type: Number,
      default: 0,
    },
    
    // Service Info (if offering repair/installation)
    serviceAvailable: {
      type: Boolean,
      default: false,
    },
    serviceType: String, // "Repair", "Installation", "Setup"
    servicePrice: Number,
    
    // Seller Info
    seller: String,
    sellerRating: Number,
    
    // SEO & Metadata
    sku: String,
    tags: [String],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", ProductSchema);