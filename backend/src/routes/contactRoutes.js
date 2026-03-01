/**
 * portfolio-backend/src/routes/contactRoutes.js
 * Public contact submission route with input validation.
 */

const express               = require('express');
const { body }              = require('express-validator');
const { submitContact }     = require('../controllers/contactController');

const router = express.Router();

// Validation chain for the contact form
const contactValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name must be under 100 characters'),

  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Must be a valid email address')
    .normalizeEmail(),

  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
    .isLength({ max: 200 }).withMessage('Subject must be under 200 characters'),

  body('message')
    .trim()
    .notEmpty().withMessage('Message is required')
    .isLength({ min: 10, max: 5000 }).withMessage('Message must be between 10 and 5000 characters'),
];

// POST /api/contact
router.post('/', contactValidation, submitContact);

module.exports = router;
