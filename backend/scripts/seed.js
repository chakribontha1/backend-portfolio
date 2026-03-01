/**
 * portfolio-backend/scripts/seed.js
 *
 * Seeds the database with Bontha Chakri's real project data from resume.
 * Run once: node scripts/seed.js
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const mongoose = require('mongoose');
const Project  = require('../src/models/Project');
const connectDB = require('../src/config/db');

const PROJECTS = [
  {
    title          : 'EduMagnetX — E-Learning Platform',
    description    : 'Full-stack e-learning platform with role-based admin dashboards, automated workflows, and REST APIs — reducing manual effort by 40%.',
    longDescription: 'Built full-stack, responsive admin dashboards enabling role-based access control for instructors, students, and admins. Automated course enrollment and progress-tracking workflows, cutting manual effort by 40%. Optimized backend queries and REST APIs, improving data consistency and reducing maintenance overhead by 30%.',
    techStack      : ['React.js', 'Node.js', 'Express.js', 'SQL', 'MongoDB', 'REST APIs', 'JWT'],
    repoUrl        : 'https://github.com/chakribontha/edumagnetx',
    featured       : true,
    order          : 1,
    published      : true,
  },
  {
    title          : 'ShareSketch — Real-Time Whiteboard',
    description    : 'Low-latency collaborative whiteboard app using WebSockets — achieving sub-50ms real-time sync with secure JWT authentication.',
    longDescription: 'Developed a real-time, low-latency collaborative whiteboard using WebSockets, achieving canvas update speeds under 50ms for seamless multi-user collaboration. Implemented secure JWT authentication and access control layers. Integrated cloud-based API services for asset storage and user management.',
    techStack      : ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'WebSockets', 'JWT', 'Canvas API'],
    repoUrl        : 'https://github.com/chakribontha/sharesketch',
    featured       : true,
    order          : 2,
    published      : true,
  },
  {
    title          : 'Vendor Management Admin Panel',
    description    : 'Enterprise multi-role authentication panel for vendor operations — enhanced platform security and cut manual dependency by 40%.',
    longDescription: 'Engineered a full-featured vendor-management admin panel at Tech Mahindra with multi-role authentication supporting admins, vendors, and auditors. Implemented fine-grained access control, audit logging, and PostgreSQL/MongoDB indexing — reducing maintenance costs by 30%.',
    techStack      : ['React.js', 'Angular', 'Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Material-UI', 'JWT/OAuth'],
    featured       : true,
    order          : 3,
    published      : true,
  },
  {
    title          : 'High-Performance REST API Platform',
    description    : 'Optimized Node.js/Express REST APIs — reduced response time by 28% using query optimization, caching, and improved integration patterns.',
    longDescription: 'Designed and implemented a suite of high-performance REST APIs at Accenture using Node.js and Express.js. Applied query optimization, Redis caching strategies, and improved API integration architecture, achieving a 28% reduction in average response time across internal dashboards.',
    techStack      : ['Node.js', 'Express.js', 'PostgreSQL', 'MongoDB', 'Docker', 'Redis', 'TypeScript'],
    featured       : false,
    order          : 4,
    published      : true,
  },
];

const seed = async () => {
  try {
    await connectDB();

    // Clear existing projects
    await Project.deleteMany({});
    console.log('[seed] Cleared existing projects');

    const inserted = await Project.insertMany(PROJECTS);
    console.log(`[seed] Inserted ${inserted.length} projects successfully`);

    process.exit(0);
  } catch (err) {
    console.error('[seed] Error:', err.message);
    process.exit(1);
  }
};

seed();
