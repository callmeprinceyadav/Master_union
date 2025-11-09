#!/bin/sh
set -e

echo "🔧 Running prisma migrate deploy…"
npx prisma migrate deploy || true

echo "🌱 Seeding database…"
npm run prisma:seed || true

echo "🚀 Starting server…"
node src/server.js
