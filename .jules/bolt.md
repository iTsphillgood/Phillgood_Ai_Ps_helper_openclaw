
## 2024-05-15 - Fast Path for Regex in findCodeRegions
**Learning:** `findCodeRegions` relies on `matchAll` for fenced code blocks and inline code blocks, which can be computationally expensive. It's used on hot paths like `stripAssistantInternalScaffolding` and `extractReasoningTags`. For plain text strings without backticks or tildes, calling `text.indexOf` can act as an $O(n)$ fast-path to bypass the regex, significantly improving chat rendering and extraction performance (from ~100ms per 10000 plain text ops to ~2ms).
**Action:** Add `if (text.indexOf('\`') === -1 && text.indexOf('~') === -1) { return []; }` at the beginning of `findCodeRegions` to early return when there are no code markers.
