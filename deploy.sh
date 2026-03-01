#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════
#  deploy.sh — Production deployment script for AWS EC2
#
#  What it does:
#  1. Builds React frontend (Vite)
#  2. Syncs static assets to S3 with proper cache headers
#  3. Invalidates CloudFront cache for HTML files
#  4. Installs backend dependencies
#  5. Restarts backend via PM2
#
#  Requirements: AWS CLI configured, PM2 installed globally
#  Usage: ./deploy.sh [--skip-frontend] [--skip-backend]
# ═══════════════════════════════════════════════════════════════

set -euo pipefail

# ── Configuration (edit these) ────────────────────────────────
S3_BUCKET="your-portfolio-bucket-name"
CLOUDFRONT_DISTRIBUTION_ID="YOUR_CF_DIST_ID"
BACKEND_DIR="./backend"
FRONTEND_DIR="./frontend"

# ── Flags ──────────────────────────────────────────────────────
SKIP_FRONTEND=false
SKIP_BACKEND=false
for arg in "$@"; do
  case $arg in
    --skip-frontend) SKIP_FRONTEND=true ;;
    --skip-backend) SKIP_BACKEND=true ;;
  esac
done

echo "╔═══════════════════════════════════════╗"
echo "║     Portfolio Deployment — AWS        ║"
echo "╚═══════════════════════════════════════╝"

# ── Frontend Build & S3 Sync ───────────────────────────────────
if [ "$SKIP_FRONTEND" = false ]; then
  echo ""
  echo "▶ [1/4] Building React frontend..."
  cd "$FRONTEND_DIR"
  npm ci --silent
  npm run build
  echo "✅ Build complete: ./dist"

  echo ""
  echo "▶ [2/4] Syncing to S3..."

  # Hashed assets (JS, CSS) — immutable cache (1 year)
  aws s3 sync dist/ "s3://$S3_BUCKET/" \
    --exclude "index.html" \
    --exclude "*.txt" \
    --cache-control "public, max-age=31536000, immutable" \
    --delete \
    --quiet

  # HTML and non-hashed files — always revalidate
  aws s3 sync dist/ "s3://$S3_BUCKET/" \
    --exclude "*" \
    --include "index.html" \
    --include "*.txt" \
    --cache-control "no-cache, no-store, must-revalidate" \
    --quiet

  echo "✅ S3 sync complete"

  echo ""
  echo "▶ [3/4] Invalidating CloudFront cache..."
  aws cloudfront create-invalidation \
    --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
    --paths "/index.html" "/" \
    --query 'Invalidation.Id' \
    --output text
  echo "✅ CloudFront invalidation triggered"

  cd ..
fi

# ── Backend Deploy ─────────────────────────────────────────────
if [ "$SKIP_BACKEND" = false ]; then
  echo ""
  echo "▶ [4/4] Deploying backend..."
  cd "$BACKEND_DIR"
  npm ci --production --silent
  echo "✅ Dependencies installed"

  # Seed DB if first deploy
  if [ "${SEED_DB:-false}" = "true" ]; then
    echo "▶ Seeding database..."
    node src/config/seed.js
    echo "✅ Database seeded"
  fi

  # Restart via PM2 (zero-downtime reload in cluster mode)
  pm2 reload ecosystem.config.js --env production || \
    pm2 start ecosystem.config.js --env production
  pm2 save

  echo "✅ Backend restarted via PM2"
  cd ..
fi

echo ""
echo "╔═══════════════════════════════════════╗"
echo "║  ✅ Deployment Complete!               ║"
echo "╚═══════════════════════════════════════╝"
