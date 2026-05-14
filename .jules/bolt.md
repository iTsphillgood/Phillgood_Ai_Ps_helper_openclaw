## 2024-05-14 - SQLite Compound Index Optimization

**Learning:** Found an opportunity to replace redundant standalone SQLite indexes (`idx_chunks_path` and `idx_chunks_source`) with a compound index (`idx_chunks_path_source`) on `(path, source)` in `src/memory/memory-schema.ts`. There are multiple queries in `manager-sync-ops.ts` and `manager-embedding-ops.ts` filtering chunks with `WHERE path = ? AND source = ?`. The compound index naturally satisfies queries filtering by the prefix alone (`path`), reducing database maintenance overhead, storage, and improving query speed for both filters together.
**Action:** Replace `idx_chunks_path` and `idx_chunks_source` with `idx_chunks_path_source` on `(path, source)`, making sure to `DROP INDEX IF EXISTS` the old indexes.
