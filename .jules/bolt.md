## 2024-07-25 - Compound Index for SQLite Chunk Deletions

**Learning:** Found a performance bottleneck in SQLite sync operations where `DELETE FROM chunks WHERE path = ? AND source = ?` in loops can lead to suboptimal index usage. Relying on single-column indices (like `path` and `source` separately) still requires SQLite to scan or intersect indices for every deletion, which adds up during large sync operations.
**Action:** Always check for and create compound indices (e.g., `(path, source)`) on frequently used `AND` conditions to avoid O(N) full index/table scans in loops, providing order-of-magnitude speedups.
