## 2024-05-24 - Optimize SQLite Indexes

**Learning:** SQLite compound indexes (e.g., path, source) naturally satisfy prefix queries (e.g., path), so we can remove redundant standalone prefix indexes to save space and improve insert/delete performance.
**Action:** When adding compound indexes, always evaluate if prefix column standalone indexes can be removed.
