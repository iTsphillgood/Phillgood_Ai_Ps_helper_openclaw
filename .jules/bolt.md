## 2024-05-16 - Add compound index for chunks path/source

**Learning:** SQLite queries filtering by both `path` and `source` (e.g. `DELETE FROM chunks WHERE path = ? AND source = ?`) are frequent. Replacing a standalone prefix index with a compound index on both columns optimizes these queries, while still serving prefix-only queries. We must explicitly drop the old standalone index for backwards compatibility.
**Action:** When adding compound indices over existing columns, always include `DROP INDEX IF EXISTS <old_prefix_index>` and keep suffix standalone indices unless proven unused.
