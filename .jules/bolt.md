## 2024-05-19 - Optimizing SQLite by adding a compound index

**Learning:** Found redundant single-column index `idx_chunks_path` along with `idx_chunks_source` in `src/memory/memory-schema.ts`. When querying by both `path` and `source`, a compound index `(path, source)` is more efficient and naturally satisfies queries filtering by prefix `path` alone.
**Action:** Replace `idx_chunks_path` with a compound index `idx_chunks_path_source (path, source)`. Keep `idx_chunks_source` to support queries filtering solely by `source`. Drop the legacy `idx_chunks_path` index if it exists.
