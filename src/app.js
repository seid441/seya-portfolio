import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

// Security & basics
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// Basic rate limit for auth endpoints
const authLimiter = rateLimit({ windowMs: 60 * 1000, max: 30 });
app.use("/api", authLimiter);

// Routes
app.use("/api", authRoutes);

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// 404 + error handler
app.use(notFound);
app.use(errorHandler);

export default app;
