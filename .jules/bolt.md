## 2026-04-24 - SQLite Compound Indices for AND conditions

**Learning:** SQLite sync operations like `DELETE FROM chunks WHERE path = ? AND source = ?` can cause O(N) scans if they lack a compound index, even if individual indices exist.
**Action:** Create compound indices (e.g., `idx_chunks_path_source`) for frequent AND queries and drop the redundant standalone index on the prefix column (e.g., `path`) to reduce database maintenance overhead while satisfying both compound and prefix queries.
