## 2025-02-23 - SQLite Compound Index on chunks table

**Learning:** SQLite uses only one index per table per query by default. Having separate `idx_chunks_path` and `idx_chunks_source` is insufficient for operations like `DELETE FROM chunks WHERE path = ? AND source = ?`, causing O(N) scans.
**Action:** Always create compound indices (e.g., `idx_chunks_path_source`) for frequently used AND conditions to optimize sync operations and avoid full table/index scans in loops.
