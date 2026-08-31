## 2024-05-21 - Optimize SQLite chunks path querying

**Learning:** The database runs frequent delete operations filtering chunks by both `path` and `source`. A standalone index on `path` does not cover `source`, leading to sub-optimal queries for `DELETE FROM chunks WHERE path = ? AND source = ?`.

**Action:** When creating indexes for compound filtering columns, use a compound index (e.g. `(path, source)`) and ensure you drop the previous redundant standalone prefix index while preserving existing backward compatibility with `DROP INDEX IF EXISTS`.
