## 2024-06-02 - SQLite compound index optimization

**Learning:** Found an opportunity to speed up database queries in `src/memory/manager-sync-ops.ts` and `src/memory/manager-embedding-ops.ts` by adding a compound index on `(path, source)` in `src/memory/memory-schema.ts`. Many queries use `WHERE path = ? AND source = ?`. Replacing the standalone `idx_chunks_path` index with a compound `idx_chunks_path_source` index provides significant speedups for these queries, and it naturally satisfies prefix queries on `path` alone. However, we must keep `idx_chunks_source` in case there are queries filtering only by `source`.
**Action:** Replace `idx_chunks_path` with `idx_chunks_path_source` on `(path, source)` for the `chunks` table.
