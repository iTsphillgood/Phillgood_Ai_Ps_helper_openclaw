## 2024-10-24 - [SQLite Compound Index Optimization]
**Learning:** SQLite sync operations like `DELETE FROM chunks WHERE path = ? AND source = ?` can cause O(N) full index/table scans in loops when only single-column indices exist.
**Action:** Always check for and create compound indices (e.g., `idx_chunks_path_source` for `path` and `source`) on frequently used AND conditions to provide order-of-magnitude speedups.
