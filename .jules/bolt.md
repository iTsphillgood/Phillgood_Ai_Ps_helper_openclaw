
## 2026-03-19 - Fast-path `findCodeRegions`
**Learning:** In high-frequency text rendering and chat extraction, unbounded regex executions (`matchAll`) on plain text are extremely expensive. Because this project extensively processes chat output, `findCodeRegions` was causing a significant bottleneck when handling simple non-code text blocks.
**Action:** Always add simple character existence checks (e.g., `indexOf` for backticks or tildes) as early-return fast-paths to bypass complex regular expressions on strings that obviously cannot match.
