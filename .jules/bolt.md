## 2024-05-15 - Fast path check for regex matchAll in high-frequency text parsing

**Learning:** In high-frequency text extraction paths (like `extractThinking` and `extractRawText`), unbounded regexes like `matchAll` on large texts are extremely expensive and map/filter/join over arrays adds unnecessary overhead.
**Action:** Always add a fast-path check (e.g. `if (rawText.indexOf("<") === -1 || rawText.search(/<\s*think/i) === -1) return null;`) before executing `matchAll`. Replace array `.map().filter().join()` and similar functional array methods with traditional `for` loops for string concatenation when optimizing performance-critical data-extraction paths.
