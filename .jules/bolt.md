## 2025-03-08 - SQLite Compound Indexes

**Learning:** The application heavily queries the `chunks` table using both `path` and `source` together (e.g. `WHERE path = ? AND source = ?`). Previously it only had standalone indices on `path` and `source`, causing the SQLite query planner to use the less efficient `idx_chunks_source` index to filter down rows before scanning for `path`.
**Action:** When adding compound indices (e.g., on `(path, source)`), remember to drop the redundant standalone index on the prefix column (`path`), but keep the index on the suffix column (`source`) for queries that filter by the suffix alone.
