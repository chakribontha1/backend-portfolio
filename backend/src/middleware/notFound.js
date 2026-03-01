/**
 * portfolio-backend/src/middleware/notFound.js
 * Returns 404 JSON for any unmatched route.
 */

const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
};

module.exports = notFound;
