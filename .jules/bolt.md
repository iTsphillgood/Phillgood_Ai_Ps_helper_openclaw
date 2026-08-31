## 2024-05-20 - Compound Index Optimization for SQLite Sync Operations
**Learning:** SQLite sync loops using multiple `AND` conditions (like `path = ? AND source = ?`) on non-primary-key columns trigger full table/index scans if only individual column indices are present. Standalone prefix indices are redundant when a compound index is introduced.
**Action:** Always create compound indices (e.g., `idx_chunks_path_source`) for multi-condition queries in SQLite and `DROP` the redundant prefix index (e.g., `idx_chunks_path`) to optimize query speed and reduce database maintenance overhead.
