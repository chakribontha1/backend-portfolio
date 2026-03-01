/**
 * ═══════════════════════════════════════════════════════════
 *  Portfolio Backend — Express.js Production Server
 *  Author: Bontha Chakri
 *  Deployed on: AWS EC2 behind Nginx reverse proxy
 * ═══════════════════════════════════════════════════════════
 */

require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const cors = require("cors");

const connectDB = require("./config/db");
const errorHandler = require("./middleware/errorHandler");

// Route modules
const projectRoutes = require("./routes/projects");
const contactRoutes = require("./routes/contact");
const healthRoutes = require("./routes/health");

// ── Bootstrap ──────────────────────────────────────────────
const app = express();
const PORT = process.env.PORT || 5001;

// Connect to MongoDB
connectDB();

// ── Security Middleware ────────────────────────────────────
app.use(helmet()); // Sets secure HTTP headers

// CORS: In production, CloudFront routes /api/* to EC2 (same domain).
// CORS is only needed for local dev cross-origin calls.
if (process.env.NODE_ENV !== "production") {
  app.use(
    cors({
      origin: process.env.ALLOWED_ORIGIN || "http://localhost:5173",
      credentials: true,
    })
  );
}

// ── Rate Limiting ──────────────────────────────────────────
// Global API rate limiter — prevents DoS & brute force
const globalLimiter = rateLimit({
  windowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 min
  max: Number(process.env.RATE_LIMIT_MAX) || 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: "Too many requests, please slow down." },
});
app.use("/api", globalLimiter);

// ── Body Parsing ───────────────────────────────────────────
app.use(express.json({ limit: "10kb" })); // Prevent large payload attacks
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// ── Logging ────────────────────────────────────────────────
if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined")); // Apache-style logs for prod (pipe to CloudWatch)
}

// Trust X-Forwarded-For from Nginx / CloudFront
app.set("trust proxy", 1);
app.set("etag", false);

// ── Routes ─────────────────────────────────────────────────
app.use("/api/health", healthRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/contact", contactRoutes);

// Root fallback (Nginx will handle static frontend serving)
app.get("/api", (req, res) => {
  res.json({
    success: true,
    message: "Portfolio API is running",
    version: "1.0.0",
    endpoints: [
      "GET  /api/health",
      "GET  /api/projects",
      "GET  /api/projects/:id",
      "POST /api/contact",
    ],
  });
});

// ── 404 Handler ────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({ success: false, message: `Route ${req.originalUrl} not found` });
});

// ── Global Error Handler (MUST be last) ───────────────────
app.use(errorHandler);

// ── Start Server ───────────────────────────────────────────
const server = app.listen(PORT, () => {
  console.log(`
  ┌─────────────────────────────────────────────┐
  │  🚀 Portfolio API running on port ${PORT}      │
  │  🌍 Environment: ${(process.env.NODE_ENV || "development").padEnd(24)}│
  │  📦 MongoDB: connecting...                  │
  └─────────────────────────────────────────────┘
  `);
});

// ── Graceful Shutdown ──────────────────────────────────────
// PM2 / systemd sends SIGTERM before killing the process
process.on("SIGTERM", () => {
  console.log("SIGTERM received. Closing HTTP server gracefully...");
  server.close(() => {
    console.log("HTTP server closed.");
    process.exit(0);
  });
});

process.on("unhandledRejection", (err) => {
  console.error("UNHANDLED REJECTION:", err.message);
  server.close(() => process.exit(1));
});
