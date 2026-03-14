## 2026-03-14 - [Optimize high-frequency UI message extraction]

**Learning:** [Functional array operations (`.map().filter().join()`) and unbounded regular expressions (`matchAll`) can cause significant performance overhead in high-frequency rendering paths like UI message extraction. Even when matching fails, calling `matchAll` forces regex engine evaluation which can be avoided entirely with a fast-path check.]
**Action:** [In high-frequency paths, replace array pipelines with traditional `for` loops to minimize intermediate allocations. Avoid unbounded regexes where possible, and always precede them with simple, fast-path case-insensitive substring or `.search()` checks to bypass the regex entirely when not needed.]
