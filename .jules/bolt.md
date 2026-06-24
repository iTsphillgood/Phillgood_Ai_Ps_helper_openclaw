## 2026-03-09 - SQLite Compound Indexes for Vector Database Chunks

**Learning:** In the memory system, `DELETE FROM chunks WHERE path = ? AND source = ?` is frequently executed. Relying solely on a standalone index for `path` limits query performance, as it requires scanning all chunks for a path to filter by source. Using a compound index on `(path, source)` satisfies both the compound query and single-column queries on `path`, drastically accelerating frequent delete/select operations during syncs without breaking prefix query efficiency.
**Action:** Always replace single-column prefix indexes with compound indexes when a compound index strictly satisfies the same prefix query requirements, and include a `DROP INDEX IF EXISTS` statement to cleanly migrate legacy schemas.
