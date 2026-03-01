/**
 * Database seeder — populates initial project data.
 * Run: npm run seed
 */
require("dotenv").config({ path: "../.env" });
const mongoose = require("mongoose");
const Project = require("../models/Project");

const projects = [
  {
    title: "EduMagnetX",
    description:
      "Full-stack e-learning platform with role-based admin dashboards, automated workflow management, and optimized REST APIs. Engineered comprehensive RBAC reducing manual effort by 40% and improved data consistency through backend optimization.",
    shortDescription: "E-learning platform with role-based access & automated workflows",
    techStack: ["React.js", "Node.js", "Express.js", "SQL", "PostgreSQL"],
    githubUrl: "https://github.com/chakribontha/edumagnetx",
    liveUrl: null,
    featured: true,
    order: 1,
    category: "fullstack",
    status: "published",
    stats: {
      improvement: "40% reduction in manual effort",
      users: "Multi-role admin system",
    },
  },
  {
    title: "ShareSketch",
    description:
      "Real-time collaborative whiteboard application with WebSocket-powered synchronization achieving sub-50ms update speeds. Implements secure JWT authentication, access control layers, and cloud-based API integrations for seamless team collaboration.",
    shortDescription: "Real-time collaborative whiteboard with WebSocket & JWT auth",
    techStack: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "WebSockets", "JWT"],
    githubUrl: "https://github.com/chakribontha/share-sketch",
    liveUrl: null,
    featured: true,
    order: 2,
    category: "fullstack",
    status: "published",
    stats: {
      improvement: "< 50ms update latency",
      users: "Real-time multi-user collaboration",
    },
  },
  {
    title: "Vendor Management Portal",
    description:
      "Enterprise-grade vendor management admin panel with multi-role authentication, built during tenure at Tech Mahindra. Features comprehensive workflow automation, PostgreSQL/MongoDB indexing optimization, and integrated API layers.",
    shortDescription: "Enterprise vendor management with multi-role auth & workflow automation",
    techStack: ["React.js", "Angular", "Node.js", "PostgreSQL", "MongoDB", "Material-UI"],
    githubUrl: null,
    liveUrl: null,
    featured: false,
    order: 3,
    category: "fullstack",
    status: "published",
    stats: {
      improvement: "30% reduction in maintenance cost",
      users: "40% less manual dependency",
    },
  },
  {
    title: "REST API Optimization Suite",
    description:
      "High-performance REST API layer built at Accenture with aggressive query optimization, caching strategies, and improved API integration patterns. Achieved significant response time improvements across internal platforms.",
    shortDescription: "High-performance API layer with caching & query optimization",
    techStack: ["Node.js", "Express.js", "PostgreSQL", "MongoDB", "Docker", "TypeScript"],
    githubUrl: null,
    liveUrl: null,
    featured: false,
    order: 4,
    category: "backend",
    status: "published",
    stats: {
      improvement: "28% response time reduction",
      users: "Enterprise-scale API",
    },
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/portfolio");
    console.log("Connected to MongoDB");

    await Project.deleteMany({});
    console.log("Cleared existing projects");

    const inserted = await Project.insertMany(projects);
    console.log(`✅ Seeded ${inserted.length} projects`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  }
}

seed();
