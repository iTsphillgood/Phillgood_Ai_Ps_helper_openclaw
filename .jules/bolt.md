## 2024-05-24 - Compound SQLite indices for AND conditions
**Learning:** When evaluating database performance for SQLite sync operations, standalone indices on individual columns aren't optimal for frequently used AND conditions (e.g., `path = ? AND source = ?`), leading to partial scans.
**Action:** Always create compound indices (e.g., `(path, source)`) for these queries, and remove redundant standalone indices on the prefix column to reduce database maintenance overhead.
