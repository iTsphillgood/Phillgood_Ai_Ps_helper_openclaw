## 2024-05-02 - SQLite Compound Index Optimization
**Learning:** When optimizing SQLite by adding a compound index (e.g., on `(path, source)`), remove the redundant standalone index on the prefix column (e.g., `path`), as the compound index naturally satisfies queries filtering by the prefix alone, reducing database maintenance overhead. Always use `DROP INDEX IF EXISTS` to cleanly migrate existing databases.
**Action:** Apply compound indexes for queries querying on multiple fields and clean up prefix standalone indexes.
