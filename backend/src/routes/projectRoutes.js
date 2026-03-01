/**
 * portfolio-backend/src/routes/projectRoutes.js
 * Public project routes — no authentication required.
 */

const express = require('express');
const { getAllProjects, getProjectById } = require('../controllers/projectController');

const router = express.Router();

// GET /api/projects
router.get('/', getAllProjects);

// GET /api/projects/:id
router.get('/:id', getProjectById);

module.exports = router;
