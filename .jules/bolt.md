## 2026-05-06 - Replace standalone SQLite prefix index with compound index

**Learning:** When optimizing SQLite by adding a compound index (e.g., on `(path, source)`), the redundant standalone index on the prefix column (e.g., `path`) should be removed, as the compound index naturally satisfies queries filtering by the prefix alone, reducing database maintenance overhead. Additionally, a `DROP INDEX IF EXISTS` statement must be added to cleanly migrate existing databases that already have the legacy index.
**Action:** When adding a compound index to SQLite, always remove the standalone index on the prefix column and add a `DROP INDEX IF EXISTS` statement for the removed index to ensure clean migrations.
