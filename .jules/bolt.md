## 2025-04-19 - Missing compound index causes O(N) table scans in SQLite memory schema

**Learning:** Frequently executed database sync operations like `DELETE FROM chunks WHERE path = ? AND source = ?` were causing O(N) full index/table scans because there was only a standalone index on `path`. SQLite cannot efficiently use single-column indices for compound conditions.
**Action:** Always check for missing compound indices on frequently used AND conditions (e.g., `(path, source)`). When adding a compound index, remove the redundant standalone index on the prefix column (e.g., `path`) to reduce database maintenance overhead.
