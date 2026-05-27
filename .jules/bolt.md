## 2025-03-09 - SQLite Compound Index Optimization

**Learning:** Found multiple instances where the codebase performs queries and deletions using `WHERE path = ? AND source = ?` on the `chunks` table (e.g., in `src/memory/manager-sync-ops.ts` and `src/memory/manager-embedding-ops.ts`). However, only standalone indexes on `path` and `source` exist (`idx_chunks_path` and `idx_chunks_source`), meaning these composite queries cannot take full advantage of index scanning for both columns simultaneously.
**Action:** Replace `idx_chunks_path` with a compound index on `(path, source)` in `src/memory/memory-schema.ts`. Since the compound index naturally satisfies queries matching just the prefix (`path`), the standalone `idx_chunks_path` can be safely removed/replaced.
