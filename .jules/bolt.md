## 2025-02-23 - Add Compound Indices for SQLite Queries
**Learning:** When evaluating database performance, especially for SQLite sync operations, missing compound indices on frequently used AND conditions (e.g., `DELETE FROM chunks WHERE path = ? AND source = ?`) leads to O(N) full index/table scans in loops.
**Action:** Always check for missing compound indices and create them (e.g., `idx_chunks_path_source`). In benchmarks, this provides order-of-magnitude speedups (e.g., 1800ms down to 36ms for 100k records).
