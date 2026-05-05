## 2024-05-06 - Initial setup

**Learning:** Initializing bolt journal.
**Action:** Ready to log critical learnings.

## 2024-05-06 - Optimize SQLite indexing

**Learning:** When adding a compound index (e.g., `(path, source)`) to an SQLite database, the standalone index on the prefix column (e.g., `path`) becomes redundant and should be removed. The compound index naturally satisfies queries filtering by the prefix alone.
**Action:** Always clean up redundant prefix indexes when creating compound indexes to reduce database maintenance overhead and storage size.
