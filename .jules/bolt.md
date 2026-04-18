## 2026-04-17 - Missing SQLite Compound Index for Sync Operations

**Learning:** SQLite performs poorly (O(N) full index/table scans) during sync operations when deleting rows using multiple criteria without a compound index, such as `DELETE FROM chunks WHERE path = ? AND source = ?`. Separate indices on `path` and `source` do not prevent this bottleneck in loops.
**Action:** Always create compound indices (e.g., `idx_chunks_path_source`) for frequently used AND conditions to ensure order-of-magnitude speedups for database queries.
