## 2024-05-24 - Database Index Optimization

**Learning:** SQLite sync operations in `manager-sync-ops.ts` frequently execute `DELETE FROM chunks WHERE path = ? AND source = ?` within a loop. Without a compound index on `(path, source)`, these operations cause O(N) full index/table scans which severely degrades performance over large memory datasets.
**Action:** Always verify presence of compound indices for frequently used AND conditions to optimize database queries, specifically adding `idx_chunks_path_source`.
