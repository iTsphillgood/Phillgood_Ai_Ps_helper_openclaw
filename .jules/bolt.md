## 2025-03-09 - SQLite Compound Indices

**Learning:** SQLite intersection operations for multiple separate indices can be significantly slower than querying a single compound index. The memory sync process uses `DELETE FROM chunks WHERE path = ? AND source = ?` in heavy loops. While separate `path` and `source` indices exist, adding compound indices on `(path, source)` improved localized microbenchmark deletions from 1.95s to 0.13s (a ~15x speedup for this specific SQLite operation).
**Action:** Always check for missing compound indices on frequently used AND conditions to avoid full table scans or expensive index intersection operations.
