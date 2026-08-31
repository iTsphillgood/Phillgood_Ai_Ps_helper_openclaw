## 2024-03-23 - High-Frequency Rendering Paths and Regex Bottlenecks
**Learning:** In high-frequency rendering paths (like `message-extract.ts` and `code-regions.ts`), functional array operations (`map`, `filter`) and unbounded regular expressions (`matchAll`) create significant overhead and bottlenecks.
**Action:** Always optimize by using traditional `for` loops, avoiding multiple object creation, and employing fast-path checks (e.g., `search(/<\s*tag/i)`) before executing expensive regex operations. Ensure fast-paths account for case-insensitivity and whitespace if the original regex does.
