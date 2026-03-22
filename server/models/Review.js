const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema(
  {
    productId: String,
    userId: String,
    userName: String,
    userImage: String,
    rating: {
      type: Number,
      min: 1,
      max: 5,
      required: true,
    },
    reviewTitle: String,
    reviewMessage: String,
    images: [String], // Review images
    verified: Boolean, // Verified purchase
    helpful: {
      type: Number,
      default: 0,
    },
    unhelpful: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Review", ReviewSchema);