# Bontha Chakri — Portfolio (MERN Stack)

> Production-grade portfolio website built with React (Vite) + Node.js/Express + MongoDB, deployed on AWS (S3 + CloudFront + EC2).

## Project Structure

```
portfolio/
├── frontend/                  # React + Vite (deploys to S3)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx     # Sticky nav, glass morphism, mobile menu
│   │   │   ├── Hero.jsx       # Full-screen landing with stats + CTAs
│   │   │   ├── Hero3D.jsx     # React Three Fiber 3D scene
│   │   │   ├── About.jsx      # Skills grid + professional summary
│   │   │   ├── Projects.jsx   # API-driven project cards with filters
│   │   │   ├── Experience.jsx # Work timeline + achievements
│   │   │   ├── Contact.jsx    # Form → POST /api/contact
│   │   │   └── Footer.jsx
│   │   ├── hooks/
│   │   │   ├── useProjects.js      # Data fetching hook
│   │   │   └── useScrollAnimation.js # IntersectionObserver hook
│   │   ├── utils/
│   │   │   └── api.js         # All fetch calls use relative paths (/api/*)
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css          # Tailwind + design tokens
│   ├── vite.config.js         # Proxy + chunk splitting
│   ├── tailwind.config.js     # Custom tokens (colors, fonts, animations)
│   └── index.html             # Full SEO + JSON-LD + OG tags
│
├── backend/                   # Express.js (deploys to EC2)
│   └── src/
│       ├── models/
│       │   ├── Project.js     # Mongoose schema + indexes
│       │   └── Contact.js     # Mongoose schema + indexes
│       ├── controllers/
│       │   ├── projectController.js
│       │   └── contactController.js
│       ├── routes/
│       │   ├── projects.js    # GET /api/projects, POST /api/projects
│       │   ├── contact.js     # POST /api/contact (rate-limited)
│       │   └── health.js      # GET /api/health
│       ├── middleware/
│       │   ├── errorHandler.js # Global error handler
│       │   └── validate.js    # express-validator wrapper
│       └── config/
│           ├── db.js          # MongoDB connection
│           └── seed.js        # Initial data seeder
│
├── nginx.conf                 # Production Nginx config
├── ecosystem.config.js        # PM2 cluster config
├── deploy.sh                  # One-command deployment script
└── ARCHITECTURE.md            # Full AWS architecture + request flow

```

## Quick Start (Local Dev)

```bash
# 1. Backend
cd backend
cp .env.example .env        # Set MONGO_URI
npm install
npm run seed               # Seed projects
npm run dev                # Starts on :5000

# 2. Frontend (new terminal)
cd frontend
npm install
npm run dev                # Starts on :5173 (proxies /api → :5000)
```

## Deploy

```bash
# Set env vars in .env then:
./deploy.sh                # Full deploy (frontend + backend)
./deploy.sh --skip-frontend # Backend only
./deploy.sh --skip-backend  # Frontend only
```

See `ARCHITECTURE.md` for the complete AWS architecture walkthrough.
