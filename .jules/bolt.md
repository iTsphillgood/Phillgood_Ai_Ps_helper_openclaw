## 2025-05-03 - Compound index for chunks table

**Learning:** In SQLite, adding a compound index (e.g., on `(path, source)`) satisfies queries filtering by multiple columns significantly faster. It also naturally satisfies queries filtering by the prefix alone (e.g., `path`), meaning the redundant standalone index on the prefix column can be removed to reduce database maintenance overhead.
**Action:** Replace standalone indexes with compound indexes for commonly queried multi-column pairs, and remove the standalone index on the prefix column. Ensure backward compatibility by dropping the old standalone index if it exists.
