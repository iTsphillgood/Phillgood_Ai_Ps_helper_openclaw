## 2024-05-18 - [SQLite Compound Index Optimization]

**Learning:** When optimizing SQLite queries that filter on multiple columns (like `path` and `source` in `manager-sync-ops.ts`), adding a compound index (e.g., on `(path, source)`) significantly improves performance. Furthermore, the standalone index on the prefix column (`path`) becomes redundant and should be removed to reduce database maintenance overhead. Always use `DROP INDEX IF EXISTS` to cleanly migrate existing databases.
**Action:** Before adding new indexes, check if existing ones can be replaced by a more efficient compound index that covers both single-column and multi-column queries, and remember to explicitly drop the obsolete ones.
