
import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { rateLimit } from "express-rate-limit";

import { connectDatabase } from "./config/database.js";
import adminAuthRoutes from "./routes/adminAuthRoutes.js";
import advertisementRoutes from "./routes/advertisementRoutes.js";
import enquiryRoutes from "./routes/enquiryRoutes.js";

const app = express();

const PORT = process.env.PORT || 5000;

// Security
app.use(
  helmet({
    crossOriginResourcePolicy: {
      policy: "cross-origin",
    },
  })
);
// Frontend connection
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  })
);

// JSON data
app.use(express.json());

// Rate limiter
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  standardHeaders: true,
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

// Static uploaded files
app.use("/uploads", express.static("uploads"));

// Health API
app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Backend server is running successfully!",
  });
});

// Admin Login API
app.use("/api/admin", adminAuthRoutes);

// Advertisement APIs
app.use("/api/advertisements", advertisementRoutes);

// Enquiry APIs
app.use("/api/enquiries", enquiryRoutes);

// Start server
const startServer = async () => {
  await connectDatabase();

  app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
  });
};

startServer();
