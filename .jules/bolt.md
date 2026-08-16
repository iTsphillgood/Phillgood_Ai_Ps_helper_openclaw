## 2024-03-09 - [Rejected Optimization: String manipulation micro-optimizations in chat UI]

**Learning:** Replacing functional array chains (`.map()`, `.filter()`, `.join()`) with imperative `for...of` loops and manual string concatenation in UI parsing logic is considered a micro-optimization with no measurable impact. It severely degrades code readability and maintainability.
**Action:** Avoid micro-optimizations. Focus on measurable performance bottlenecks like N+1 queries, large bundle sizes, unnecessary re-renders, or missing caching.

## 2024-03-09 - [SQLite Compound Index Optimization for Sync Deletes]

**Learning:** During memory synchronization, the process iterated through files and deleted related chunks using `DELETE FROM chunks WHERE path = ? AND source = ?`. Although the table had individual indices on `path` and `source`, the lack of a compound index on `(path, source)` led to performance degradation. SQLite evaluates the `AND` condition far more efficiently with a compound index, bypassing intersection logic or table scans.
**Action:** Always evaluate query access patterns in loops (like sync operations) and add compound indices where `AND` clauses are regularly used to filter rows, resulting in order-of-magnitude speedups.
