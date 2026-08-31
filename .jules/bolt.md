## 2024-05-24 - Compound SQLite Index for Faster Lookups

**Learning:** SQLite queries filtering on `path` and `source` together are frequent in the codebase (e.g., `WHERE path = ? AND source = ?`). A standalone index on `path` isn't optimal for these queries.
**Action:** Replace the standalone index on the prefix column with a compound index on `(path, source)`. Always `DROP INDEX IF EXISTS` the old standalone index to ensure clean migrations.
