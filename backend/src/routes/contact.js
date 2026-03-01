/**
 * Contact routes — /api/contact
 */
const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const rateLimit = require("express-rate-limit");
const validate = require("../middleware/validate");
const { submitContact, getContacts } = require("../controllers/contactController");

// Strict rate limit for contact form — prevents spam
const contactLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5,                    // Max 5 submissions per IP/hour
  message: {
    success: false,
    message: "Too many messages sent. Please try again in an hour.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Validation rules for contact form
const contactValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("Name is required")
    .isLength({ min: 2, max: 100 }).withMessage("Name must be 2-100 characters"),
  body("email")
    .trim()
    .notEmpty().withMessage("Email is required")
    .isEmail().withMessage("Invalid email address")
    .normalizeEmail(),
  body("subject")
    .trim()
    .notEmpty().withMessage("Subject is required")
    .isLength({ max: 200 }).withMessage("Subject too long"),
  body("message")
    .trim()
    .notEmpty().withMessage("Message is required")
    .isLength({ min: 10, max: 2000 }).withMessage("Message must be 10-2000 characters"),
];

// Public: submit form
router.post("/", contactLimiter, contactValidation, validate, submitContact);

// Admin: view messages (add JWT middleware in production)
router.get("/", getContacts);

module.exports = router;
