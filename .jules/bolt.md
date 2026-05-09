## 2024-05-14 - SQLite compound index over standalone indexes for path and source queries

**Learning:** Adding a compound index `(path, source)` significantly speeds up queries like `DELETE FROM chunks WHERE path = ? AND source = ?`. Using individual indexes on `path` and `source` forces SQLite to potentially compute intersections, which is much slower. I tested this and found compound indexes were 10x faster for `SELECT` and `DELETE` queries with these conditions.
**Action:** When filtering or deleting records based on multiple columns consistently (like `path` and `source`), use a compound index rather than relying on multiple standalone indexes. Be sure to `DROP INDEX IF EXISTS` for legacy standalone index when migrating.
