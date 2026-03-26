## 2024-03-22 - Optimize High-Frequency UI Renders

**Learning:** High-frequency rendering paths (like `extractRawText`, `extractThinking` during chat streaming) suffer performance penalties from functional array chains (`.map().filter()`) and unbounded regular expressions without fast-paths. Even string operations that execute on every frame add up quickly.
**Action:** In chat UI extraction functions or similar high-frequency paths, always prefer traditional `for...of` loops over array functional chaining. Add fast-path checks (like `.search(/<\s*tag/i)`) before running expensive regex `matchAll` operations.
