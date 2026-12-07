#!/bin/sh
set -e

npx prisma migrate deploy

if [ "${SEED_ON_START:-true}" = "true" ]; then
  node dist-seed/prisma/seed.js --if-empty
fi

exec node dist/server.js
