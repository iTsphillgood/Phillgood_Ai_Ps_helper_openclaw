## 2024-05-23 - Add Compound Index on chunks table

**Learning:** The database uses `WHERE path = ? AND source = ?` frequently in `src/memory/manager-sync-ops.ts` to manage chunks, but only had single-column indexes on `path` and `source`. Using a compound index `(path, source)` significantly speeds up queries containing both conditions, as verified by a benchmark (436ms vs 1902ms for 1000 queries on 10k rows).
**Action:** When creating tables that are queried with multiple column conditions, evaluate if a compound index would be more efficient than individual column indices. Added `idx_chunks_path_source` to `memory-schema.ts`.
