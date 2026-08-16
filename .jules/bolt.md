## 2024-05-01 - Formatting cost values

**Learning:** When formatting cost values for display (e.g., in UI or utility functions), local models with 0 cost can result in decimal outputs like `$0.00` or `$0.0000`, which looks strange when the model is meant to be completely free.
**Action:** Always intercept zero values and explicitly format them as `'Free'` rather than relying on raw decimal formatting. This optimizes user clarity for locally-run, cost-free models.

## 2024-05-01 - Optimizing SQLite Compound Indexes

**Learning:** When adding a compound index to a SQLite database (e.g., `(path, source)`), keeping a standalone index on the prefix column (`path`) is redundant because the compound index naturally satisfies queries filtering on just the prefix.
**Action:** Remove redundant standalone indexes when adding a compound index to reduce index maintenance overhead during inserts and updates.
