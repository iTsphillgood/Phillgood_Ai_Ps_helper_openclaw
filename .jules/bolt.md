## 2024-05-18 - Missing Compound Index on `chunks` Table
**Learning:** SQLite database operations targeting the `chunks` table with `WHERE path = ? AND source = ?` perform full index/table scans in loops, causing order-of-magnitude slowdowns.
**Action:** Always check for missing compound indices on frequently used AND conditions to avoid O(N) full index/table scans in loops.
