## 2026-03-09 - Compound indexing for dual-condition WHERE queries

**Learning:** Frequent deletion and selection queries in memory sync operations (like `DELETE FROM chunks WHERE path = ? AND source = ?`) were relying on separate, standalone indexes or missing compound indices, which doesn't optimally resolve dual-conditional composite conditions.
**Action:** When a table has queries heavily relying on multiple WHERE columns connected by AND, replace the primary standalone index with a compound index combining those exact columns (e.g., `(path, source)`). This speeds up search, memory, and sync operations significantly.
