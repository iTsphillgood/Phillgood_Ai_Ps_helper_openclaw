## 2024-05-24 - [Avoid Array Allocation and Heavy Regex in Hot Paths]

**Learning:** `message-extract.ts` heavily uses `Array.prototype.map().filter().join()` and expensive Regexes in string extraction functions (`extractText`, `extractThinking`, `stripEnvelope`) that are frequently called during UI rendering. Array allocations and lack of fast paths for Regexes create a significant performance bottleneck.
**Action:** Replace functional array pipelines with traditional `for` loops and string concatenation. Introduce fast-path checks (`startsWith`, `indexOf`) before running heavy regex matches in parsing logic. This results in up to ~4x performance improvement for message text extraction.
