/**
 * portfolio-backend/src/middleware/auth.js
 *
 * JWT verification middleware.
 * Attach to any route that requires admin access.
 */

const jwt = require('jsonwebtoken');

const protect = (req, res, next) => {
  let token;

  // Accept token from Authorization: Bearer <token> header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded; // Attach decoded payload for downstream use
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
};

module.exports = protect;
