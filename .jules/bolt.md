## 2024-05-18 - Optimize chunks table querying with compound index

**Learning:** When optimizing SQLite by adding a compound index (e.g., on `(path, source)`), remove the redundant standalone index on the prefix column (e.g., `path`), as the compound index naturally satisfies queries filtering by the prefix alone, reducing database maintenance overhead.
**Action:** Always add `DROP INDEX IF EXISTS <index_name>;` to cleanly migrate existing databases that already have the legacy index, rather than just deleting the `CREATE INDEX` statement.
