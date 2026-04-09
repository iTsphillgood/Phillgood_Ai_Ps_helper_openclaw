## 2025-04-09 - Compound Indices for SQLite Delete Operations

**Learning:** SQLite performance degrades significantly in sync loops without compound indices for queries like `DELETE FROM chunks WHERE path = ? AND source = ?`. Single-column indices (`idx_chunks_path`, `idx_chunks_source`) still require SQLite to do extra work to intersect them or scan one index.
**Action:** Always check for missing compound indices on frequently used multi-column `WHERE` conditions (especially in sync operations) to avoid O(N) scans.
