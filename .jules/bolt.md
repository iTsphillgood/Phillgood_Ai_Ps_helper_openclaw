## 2025-01-30 - Compound indexes for SQLite sync operations

**Learning:** SQLite sync operations that frequently execute `DELETE FROM chunks WHERE path = ? AND source = ?` can cause O(N) full index/table scans in loops if they only have individual indexes on `path` and `source`.
**Action:** Always check for missing compound indexes on frequently used AND conditions and create them (e.g., `idx_chunks_path_source` or `idx_files_path_source`) to provide order-of-magnitude speedups.
