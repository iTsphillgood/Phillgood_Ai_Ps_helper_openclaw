## 2024-05-24 - Optimize memory SQLite schema

**Learning:** Standalone SQLite indexes on `path` and `source` can be optimized with a compound index `(path, source)` since queries often filter by path. However, the standalone `idx_chunks_source` needs to remain if the suffix is queried independently.
**Action:** Replace `idx_chunks_path` with a compound index `idx_chunks_path_source` on `(path, source)` and ensure existing standalone index is dropped cleanly if replacing it.
