/**
 * Project Schema
 * Represents a portfolio project displayed on the site.
 */
const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      maxlength: [1000, "Description cannot exceed 1000 characters"],
    },
    shortDescription: {
      type: String,
      maxlength: [200, "Short description cannot exceed 200 characters"],
    },
    techStack: {
      type: [String],
      required: [true, "Tech stack is required"],
      validate: {
        validator: (arr) => arr.length > 0,
        message: "At least one technology is required",
      },
    },
    liveUrl: {
      type: String,
      default: null,
    },
    githubUrl: {
      type: String,
      default: null,
    },
    imageUrl: {
      type: String,
      default: null,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    order: {
      type: Number,
      default: 0, // Used to control display order
    },
    category: {
      type: String,
      enum: ["fullstack", "frontend", "backend", "devops", "other"],
      default: "fullstack",
    },
    status: {
      type: String,
      enum: ["published", "draft"],
      default: "published",
    },
    stats: {
      // Optional metrics to highlight impact
      improvement: String, // e.g. "40% reduction in manual effort"
      users: String,       // e.g. "500+ active users"
    },
  },
  {
    timestamps: true, // createdAt, updatedAt
  }
);

// Index for fast featured/ordered queries
projectSchema.index({ featured: -1, order: 1 });

module.exports = mongoose.model("Project", projectSchema);
