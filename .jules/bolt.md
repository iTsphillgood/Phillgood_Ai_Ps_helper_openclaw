## 2025-05-14 - Optimize SQLite chunks index

**Learning:** In the memory schema, queries frequently filter by `path` and `source` together (e.g. `WHERE path = ? AND source = ?`). Creating a compound index on `(path, source)` and removing the redundant standalone index on the prefix column (`path`) improves query performance while reducing database maintenance overhead.
**Action:** When adding a compound index to SQLite schema, always drop the redundant standalone index on the prefix column and include `DROP INDEX IF EXISTS` to cleanly migrate existing databases.
