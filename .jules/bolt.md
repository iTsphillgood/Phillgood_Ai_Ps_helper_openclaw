## 2024-05-24 - Compound Index for path and source in SQLite

**Learning:** The application frequently queries SQLite with `path = ? AND source = ?` in both the `chunks` and `files` tables (e.g., in `manager-sync-ops.ts` and `manager-embedding-ops.ts`). Currently, there are standalone indexes on `path` and `source` for `chunks`, and `files` has `path` as the primary key. Adding a compound index on `(path, source)` optimizes these compound WHERE clauses natively, preventing SQLite from doing an index intersection or ignoring one index.
**Action:** Replace `idx_chunks_path` with a compound index `idx_chunks_path_source(path, source)` and ensure we clean up the redundant single-column index.
