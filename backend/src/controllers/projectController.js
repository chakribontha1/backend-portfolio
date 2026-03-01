/**
 * Project Controller — handles all /api/projects routes.
 */
const Project = require("../models/Project");

// GET /api/projects
// Returns published projects, sorted by featured → order
const getProjects = async (req, res, next) => {
  try {
    const { category, featured } = req.query;

    const filter = { status: "published" };
    if (category) filter.category = category;
    if (featured === "true") filter.featured = true;

    const projects = await Project.find(filter)
      .sort({ featured: -1, order: 1 })
      .select("-__v -status") // Omit internal fields from response
      .lean(); // Return plain JS objects (faster)

    res.json({
      success: true,
      count: projects.length,
      data: projects,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/projects/:id
const getProjectById = async (req, res, next) => {
  try {
    const project = await Project.findById(req.params.id).select("-__v").lean();
    if (!project) {
      return res.status(404).json({ success: false, message: "Project not found" });
    }
    res.json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
};

// POST /api/projects  (Admin protected — JWT required)
const createProject = async (req, res, next) => {
  try {
    const project = await Project.create(req.body);
    res.status(201).json({ success: true, data: project });
  } catch (err) {
    next(err);
  }
};

module.exports = { getProjects, getProjectById, createProject };
