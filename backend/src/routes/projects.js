/**
 * Project routes — /api/projects
 */
const express = require("express");
const router = express.Router();
const { body, param } = require("express-validator");
const validate = require("../middleware/validate");
const { getProjects, getProjectById, createProject } = require("../controllers/projectController");

// Public routes
router.get("/", getProjects);
router.get(
  "/:id",
  [param("id").isMongoId().withMessage("Invalid project ID")],
  validate,
  getProjectById
);

// Protected admin route (JWT middleware would go here in production)
router.post(
  "/",
  [
    body("title").trim().notEmpty().withMessage("Title is required").isLength({ max: 100 }),
    body("description").trim().notEmpty().withMessage("Description is required"),
    body("techStack").isArray({ min: 1 }).withMessage("At least one tech required"),
    body("category").optional().isIn(["fullstack", "frontend", "backend", "devops", "other"]),
  ],
  validate,
  createProject
);

module.exports = router;
