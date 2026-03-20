## 2025-03-20 - High-frequency rendering path optimization

**Learning:** In high-frequency rendering paths (like UI message extraction), functional array operations (map/filter/join) and complex unbounded regular expressions introduce significant overhead.
**Action:** Optimize using traditional `for` loops and fast-path checks before expensive regexes like `matchAll`. Ensure fast-paths account for case-insensitivity and whitespace if the original regex does (e.g., using a simple `.search(/<\s*tag/i)` rather than a strict `.indexOf()`).
