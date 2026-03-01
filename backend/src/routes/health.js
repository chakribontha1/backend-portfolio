/**
 * Health check endpoint — used by AWS ALB / Nginx / monitoring
 */
const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

router.get("/", (req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus = ["disconnected", "connected", "connecting", "disconnecting"][dbState];

  const health = {
    status: dbState === 1 ? "ok" : "degraded",
    timestamp: new Date().toISOString(),
    uptime: `${Math.floor(process.uptime())}s`,
    environment: process.env.NODE_ENV,
    database: dbStatus,
    version: process.env.npm_package_version || "1.0.0",
  };

  res.status(dbState === 1 ? 200 : 503).json(health);
});

module.exports = router;
