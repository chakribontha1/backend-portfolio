# Portfolio Architecture — AWS Production Deployment

## Request Flow Diagram

```
User Browser
     │
     │ HTTPS (all traffic)
     ▼
┌─────────────────────────────────────────────┐
│            AWS CloudFront CDN               │
│         yourdomain.com (custom SSL)         │
│                                             │
│  Behavior 1: /api/*  ──────────────────────►│─── EC2 Origin
│  Behavior 2: /*      ──────────────────────►│─── S3 Origin
└─────────────────────────────────────────────┘
         │                        │
         │                        │
         ▼                        ▼
┌─────────────────┐    ┌──────────────────────┐
│   AWS EC2 t3a   │    │   AWS S3 Bucket       │
│   (us-east-1)   │    │   (Static Website)    │
│                 │    │                        │
│  ┌───────────┐  │    │  /index.html (no-cache)│
│  │   Nginx   │  │    │  /assets/app.[hash].js │
│  │ :80/:443  │  │    │  /assets/app.[hash].css│
│  └─────┬─────┘  │    │  (immutable, 1yr cache)│
│        │        │    └──────────────────────┘
│        │ proxy  │
│        ▼        │
│  ┌───────────┐  │
│  │  Express  │  │    ┌──────────────────────┐
│  │  :5000    │◄─┼────┤   MongoDB Atlas       │
│  │  (PM2     │  │    │   (or EC2 MongoDB)    │
│  │  cluster) │  │    └──────────────────────┘
│  └───────────┘  │
└─────────────────┘
```

## Why No CORS?

All traffic goes through CloudFront at **yourdomain.com**:
- `/api/*` → CloudFront behavior routes to **EC2 origin** (Nginx → Express)
- `/*`    → CloudFront behavior routes to **S3 origin** (React SPA)

Both frontend and backend share the **same domain** — CORS never applies.
The frontend calls `/api/projects` (relative URL), which CloudFront routes correctly.

## CloudFront Behaviors (Order Matters)

| Precedence | Path Pattern | Origin        | Cache Policy           |
|:----------:|:-------------|:--------------|:-----------------------|
| 1          | `/api/*`     | EC2 (Nginx)   | No cache (dynamic)     |
| 2          | `/*.js`      | S3 bucket     | 1 year (immutable)     |
| 3          | `/*.css`     | S3 bucket     | 1 year (immutable)     |
| 4          | `/*`         | S3 bucket     | index.html: no-cache   |

## S3 Bucket Configuration

```json
{
  "BlockPublicAcls": true,
  "BlockPublicPolicy": true,
  "IgnorePublicAcls": true,
  "RestrictPublicBuckets": true
}
```
Access granted only via **CloudFront Origin Access Control (OAC)** — not public.

## EC2 Setup Commands

```bash
# 1. Install Node.js 20 LTS
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# 2. Install PM2 + Nginx
sudo npm install -g pm2
sudo apt-get install -y nginx

# 3. Configure Nginx (see nginx.conf)
sudo cp nginx.conf /etc/nginx/sites-available/portfolio
sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx

# 4. Clone and deploy backend
git clone https://github.com/chakribontha/portfolio.git /var/www/portfolio
cd /var/www/portfolio
cp .env.example backend/.env  # Fill in MONGO_URI etc.
npm install --prefix backend
npm run seed --prefix backend

# 5. Start with PM2
pm2 start ecosystem.config.js --env production
pm2 startup  # Auto-start on reboot
pm2 save

# 6. Open port 80 in EC2 Security Group
# Inbound: HTTP (80) from CloudFront IP ranges only
```

## Sample API Responses

### GET /api/projects
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "6640a1b2c3d4e5f6a7b8c9d0",
      "title": "EduMagnetX",
      "description": "Full-stack e-learning platform...",
      "shortDescription": "E-learning with role-based access",
      "techStack": ["React.js", "Node.js", "PostgreSQL"],
      "featured": true,
      "order": 1,
      "category": "fullstack",
      "liveUrl": null,
      "githubUrl": "https://github.com/chakribontha/edumagnetx",
      "stats": {
        "improvement": "40% reduction in manual effort",
        "users": "Multi-role admin system"
      },
      "createdAt": "2024-03-01T10:00:00.000Z",
      "updatedAt": "2024-03-01T10:00:00.000Z"
    }
  ]
}
```

### POST /api/contact (Success)
```json
{
  "success": true,
  "message": "Message received! I'll get back to you within 24 hours.",
  "data": {
    "id": "6640b2c3d4e5f6a7b8c9d1e2",
    "name": "Recruiter Name",
    "email": "recruiter@company.com",
    "submittedAt": "2024-05-12T14:30:00.000Z"
  }
}
```

### POST /api/contact (Validation Error)
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    { "field": "email", "message": "Invalid email address" },
    { "field": "message", "message": "Message must be 10-2000 characters" }
  ]
}
```

### GET /api/health
```json
{
  "status": "ok",
  "timestamp": "2024-05-12T14:30:00.000Z",
  "uptime": "3600s",
  "environment": "production",
  "database": "connected",
  "version": "1.0.0"
}
```

## MongoDB Schemas

### Project Schema
```javascript
{
  title:            String (required, max 100)
  description:      String (required, max 1000)
  shortDescription: String (max 200)
  techStack:        [String] (required, min 1 item)
  liveUrl:          String | null
  githubUrl:        String | null
  imageUrl:         String | null
  featured:         Boolean (default: false)
  order:            Number (display order)
  category:         Enum ["fullstack","frontend","backend","devops","other"]
  status:           Enum ["published","draft"]
  stats: {
    improvement:    String  // "40% reduction in manual effort"
    users:          String  // "500+ active users"
  }
  createdAt:        Date (auto)
  updatedAt:        Date (auto)
}
```

### Contact Schema
```javascript
{
  name:    String (required, 2-100 chars)
  email:   String (required, valid email, lowercase)
  subject: String (required, max 200)
  message: String (required, 10-2000 chars)
  status:  Enum ["new","read","replied"] (default: "new")
  ip:      String (sender IP for abuse tracking)
  createdAt: Date (auto)
  updatedAt: Date (auto)
}
```

## Performance Optimizations

- **Vite code splitting**: React, Three.js, Framer Motion in separate chunks → parallel CDN caching
- **S3 immutable caching**: Content-hashed assets cached 1 year in CloudFront
- **Express**: `lean()` queries, rate limiting, Helmet security headers
- **Three.js**: `dpr={[1, 1.5]}` limits pixel ratio; `performance.min=0.5` auto-degrades on slow GPUs
- **Images**: All served from CloudFront CDN, not EC2
- **PM2 cluster mode**: Utilizes all EC2 CPU cores
- **MongoDB Atlas**: Replica set with read preference = secondaryPreferred
