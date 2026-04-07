## 2026-04-07 - Missing Compound Indices in SQLite Sync

**Learning:** SQLite queries with multiple AND conditions (e.g., `WHERE path = ? AND source = ?`) in tight sync loops can trigger O(N) scans if they lack a matching compound index, severely degrading local sync performance. Single-column indices are insufficient.
**Action:** Always create compound indices (e.g., `CREATE INDEX idx_chunks_path_source ON chunks(path, source)`) for frequently executed, multi-condition queries in SQLite.
