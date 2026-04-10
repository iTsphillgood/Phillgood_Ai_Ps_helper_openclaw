## 2026-04-10 - Add compound index for chunks path and source
**Learning:** SQLite sync operations using AND conditions (like `path = ? AND source = ?`) can cause full index or table scans if only single-column indices exist.
**Action:** Always check for missing compound indices on frequently used AND conditions in loops, like `idx_chunks_path_source`, to ensure O(1) lookups instead of O(N) scans.
