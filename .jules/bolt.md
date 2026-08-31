## 2025-03-09 - High-Frequency Rendering String Parsing Fast-Paths

**Learning:** In high-frequency rendering paths (like `extractThinking` and UI message extraction), complex unbounded regular expressions (e.g., `matchAll` over large chat message logs) cause significant CPU overhead and blocking behavior.
**Action:** When extracting data using complex regexes over large text strings, introduce a fast-path check (e.g., `.search(/<\s*tag/i)`) and skip expensive regexes and unbounded `matchAll` calls completely if the tag isn't even present. Additionally, avoid allocating arrays and chaining functional `.map().filter()` array operations by replacing them with traditional `for` or `for...of` loops to iterate through matches quickly.
