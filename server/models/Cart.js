const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema(
  {
    userId: String,
    cartItems: [
      {
        productId: String,
        title: String,
        image: String,
        price: Number,
        salePrice: Number,
        quantity: Number,
      },
    ],
    serviceItems: [
      {
        serviceId: String,
        serviceName: String,
        serviceType: String,
        price: Number,
        quantity: Number,
      },
    ],
    totalPrice: Number,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Cart", CartSchema);