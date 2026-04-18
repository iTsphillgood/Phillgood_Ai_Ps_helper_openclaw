## 2024-05-24 - Compound Index for SQLite File Deletions
**Learning:** SQLite sync operations performing frequent DELETEs on `chunks` and `files` tables using `WHERE path = ? AND source = ?` cause full table scans without compound indices.
**Action:** Always create compound indices for frequently used AND query conditions to avoid O(N) full table/index scans in synchronization loops.
