#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CONTAINER="${DB_CONTAINER:-medicare-db}"
DB_USER="${POSTGRES_USER:-medicare}"
DB_NAME="${POSTGRES_DB:-medicare}"
strip_meta() { grep -vE '^\\(un)?restrict '; }
FLAGS=(--no-owner --no-privileges -U "$DB_USER" -d "$DB_NAME")

docker exec "$CONTAINER" pg_dump "${FLAGS[@]}" --clean --if-exists | strip_meta > "$DIR/medicare_dump.sql"
docker exec "$CONTAINER" pg_dump "${FLAGS[@]}" --schema-only | strip_meta > "$DIR/schema.sql"
docker exec "$CONTAINER" pg_dump "${FLAGS[@]}" --data-only --column-inserts --exclude-table=refresh_tokens | strip_meta > "$DIR/seed.sql"

echo "Wrote medicare_dump.sql, schema.sql and seed.sql to $DIR"
