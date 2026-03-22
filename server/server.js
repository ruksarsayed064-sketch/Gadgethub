const dns = require("dns");
dns.setServers(['8.8.8.8','8.8.4.4']);

const express = require("express");
const mongoose = require("mongoose");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// Auth Routes
const authRouter = require("./routes/auth/auth-routes");

// Admin Routes
const adminProductsRouter = require("./routes/admin/products-routes");
const adminOrderRouter = require("./routes/admin/order-routes");
const adminServiceRouter = require("./routes/shop/service-routes");

// Shop Routes
const shopProductsRouter = require("./routes/shop/products-routes");
const shopServiceRouter = require("./routes/shop/service-routes");
const shopCartRouter = require("./routes/shop/cart-routes");
const shopAddressRouter = require("./routes/shop/address-routes");
const shopOrderRouter = require("./routes/shop/order-routes");
const shopSearchRouter = require("./routes/shop/search-routes");
const shopReviewRouter = require("./routes/shop/review-routes");

// Common Routes
const commonFeatureRouter = require("./routes/common/feature-routes");

// MongoDB Connection
mongoose
  .connect("mongodb+srv://ruksarsayed064_db_user:Saleemhusna@cluster0.70ggcsm.mongodb.net/gadgtstore?retryWrites=true&w=majority")

  .then(() => console.log("MongoDB connected"))
  .catch((error) => console.log("MongoDB error:", error));

const app = express();
const PORT = process.env.PORT || 5000;

// CORS Configuration
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    methods: ["GET", "POST", "DELETE", "PUT"],
    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "Cache-Control",
      "Expires",
      "Pragma",
    ],
    credentials: true,
  })
);

// Middleware
app.use(cookieParser());
app.use(express.json());

// Routes

// Authentication
app.use("/api/auth", authRouter);

// Admin Routes
app.use("/api/admin/products", adminProductsRouter);
app.use("/api/admin/orders", adminOrderRouter);
app.use("/api/admin/services", adminServiceRouter);

// Shop Routes
app.use("/api/shop/products", shopProductsRouter);
app.use("/api/shop/services", shopServiceRouter);
app.use("/api/shop/cart", shopCartRouter);
app.use("/api/shop/address", shopAddressRouter);
app.use("/api/shop/order", shopOrderRouter);
app.use("/api/shop/search", shopSearchRouter);
app.use("/api/shop/review", shopReviewRouter);

// Common Routes
app.use("/api/common/feature", commonFeatureRouter);

// Health Check
app.get("/api/health", (req, res) => {
  res.json({ status: "Server is running" });
});

// Error Handling Middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// Start Server
app.listen(PORT, () => {
  console.log( `Server running on port ${PORT}`);
});
