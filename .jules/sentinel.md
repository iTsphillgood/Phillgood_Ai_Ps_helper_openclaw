## 2026-01-30 - Reflected XSS in Control UI
**Vulnerability:** The Control UI injected configuration values (like `assistantName`) directly into a `<script>` tag using `JSON.stringify()`, which is unsafe because it doesn't escape HTML-sensitive characters like `</script>`.
**Learning:** `JSON.stringify()` is not sufficient for safely embedding JSON into HTML script tags. It must be paired with character escaping for `<` `>` `/` and line separators. Also, `JSON.stringify(undefined)` returns `undefined` (value), which can cause runtime errors if chained with `.replace()`.
**Prevention:** Use a dedicated `safeJsonStringify` utility that handles HTML escaping and edge cases like `undefined` whenever injecting data into HTML.
