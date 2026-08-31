## 2025-05-12 - SQLite Compound Index Optimization

**Learning:** Found two individual indices on `chunks` table `path` and `source` columns that are often queried together (e.g. `WHERE path = ? AND source = ?` in `manager-sync-ops.ts` and `manager-embedding-ops.ts`). A compound index `(path, source)` satisfies both the compound queries and standalone `path` queries without needing multiple indices.
**Action:** Replace `idx_chunks_path` with a compound index `idx_chunks_path_source` on `(path, source)` and safely drop the old one. Leave `idx_chunks_source` alone since `source` is sometimes queried on its own.
