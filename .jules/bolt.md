
## 2024-10-24 - Optimize SQLite queries with compound indexes
**Learning:** When optimizing SQLite by adding a compound index (e.g., on `(path, source)`), the redundant standalone index on the prefix column (`path`) can be dropped. The compound index naturally satisfies queries filtering by the prefix alone, reducing database maintenance overhead and file size.
**Action:** When creating a compound index, always check for and remove redundant standalone indexes on the prefix columns, using `DROP INDEX IF EXISTS` to cleanly migrate existing databases.
