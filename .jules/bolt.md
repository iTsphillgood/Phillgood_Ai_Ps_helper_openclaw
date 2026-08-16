## 2024-05-18 - Optimize SQLite compound index

**Learning:** When queries frequently filter by multiple columns (e.g., path and source), a compound index on `(path, source)` optimizes both the multi-column query and any prefix queries on the first column (e.g., `path`), removing the need for a separate index on just that prefix column.
**Action:** Replace single-column prefix indexes with compound indexes when adding multi-column filtering to reduce database maintenance overhead and storage.
