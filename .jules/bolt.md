## 2023-10-27 - Fast-path checks before unbounded regex in high-frequency rendering

**Learning:** Unbounded regular expressions (like `.matchAll(/[\s\S]*?/gi)`) used on large text strings without prior checks cause significant performance overhead when executing repeatedly within high-frequency loops, such as UI message extraction paths. Additionally, allocating intermediate arrays through `.map().filter()` chains creates unnecessary garbage collection pressure when executing thousands of times.

**Action:** Add `.search(/<\s*tag/i) !== -1` fast-paths before running complex regex patterns in hot-paths to ensure the expensive bounded regex engine only runs when absolutely necessary. Replace functional `map`/`filter` array combinations with simple `for` loops in these contexts to limit memory allocations.
