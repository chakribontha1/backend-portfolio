/**
 * portfolio-backend/src/routes/adminRoutes.js
 * JWT-protected admin routes for managing projects and viewing contacts.
 */

const express = require('express');
const protect = require('../middleware/auth');
const { adminLogin } = require('../controllers/authController');
const { createProject, updateProject, deleteProject } = require('../controllers/projectController');
const { getAllContacts, markAsRead } = require('../controllers/contactController');

const router = express.Router();

// ─── Auth ──────────────────────────────────────────────────────────────────────
// POST /api/admin/login  — get JWT token
router.post('/login', adminLogin);

// ─── All routes below require a valid JWT ──────────────────────────────────────
router.use(protect);

// Projects CRUD
router.post('/projects',       createProject);
router.put('/projects/:id',    updateProject);
router.delete('/projects/:id', deleteProject);

// Contacts read-only
router.get('/contacts',          getAllContacts);
router.patch('/contacts/:id/read', markAsRead);

module.exports = router;
