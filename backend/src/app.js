/**
 * portfolio-backend/src/app.js
 * Express application factory — registers middleware, routes, and error handlers.
 */

const express    = require('express');
const helmet     = require('helmet');
const morgan     = require('morgan');
const rateLimit  = require('express-rate-limit');

const projectRoutes = require('./routes/projectRoutes');
const contactRoutes = require('./routes/contactRoutes');
const adminRoutes   = require('./routes/adminRoutes');
const errorHandler  = require('./middleware/errorHandler');
const notFound      = require('./middleware/notFound');

const app = express();

// ─── Security Headers ─────────────────────────────────────────────────────────
// Helmet sets sensible HTTP security headers (XSS, CSP, HSTS, etc.)
app.use(helmet());

// ─── Request Logging ──────────────────────────────────────────────────────────
if (process.env.NODE_ENV !== 'test') {
  app.use(morgan(process.env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// ─── Body Parsing ─────────────────────────────────────────────────────────────
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// ─── Global Rate Limiter ──────────────────────────────────────────────────────
// Protects all /api/* routes from brute-force / DoS attacks
const apiLimiter = rateLimit({
  windowMs : parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 min
  max      : parseInt(process.env.RATE_LIMIT_MAX) || 100,
  message  : { success: false, message: 'Too many requests. Please try again later.' },
  standardHeaders: true,
  legacyHeaders  : false,
});
app.use('/api', apiLimiter);

// ─── Health Check ─────────────────────────────────────────────────────────────
// Used by load balancers / EC2 health checks
app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'API is healthy', timestamp: new Date() });
});

// ─── API Routes ───────────────────────────────────────────────────────────────
app.use('/api/projects', projectRoutes);
app.use('/api/contact',  contactRoutes);
app.use('/api/admin',    adminRoutes);   // JWT-protected

// ─── 404 & Error Handlers ─────────────────────────────────────────────────────
app.use(notFound);
app.use(errorHandler);

module.exports = app;
