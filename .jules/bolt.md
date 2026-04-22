## 2025-02-23 - SQLite Compound Index Optimization for Sync Operations
**Learning:** Frequent SQLite `DELETE` queries with AND conditions (e.g., `WHERE path = ? AND source = ?`) can cause O(N) full table/index scans if only single-column indices exist. Adding a compound index resolves this bottleneck, and the standalone prefix index can be safely removed to save overhead.
**Action:** Always check for compound index opportunities on frequently used AND conditions in hot paths (like sync operations). Replace redundant standalone indices on prefix columns when doing so.
