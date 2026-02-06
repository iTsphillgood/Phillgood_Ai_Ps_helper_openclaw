
## 2025-05-15 - XSS in HTML Script Injection
**Vulnerability:** Use of `JSON.stringify` to inject user-controlled data (assistant name/avatar) directly into a `<script>` tag in `src/gateway/control-ui.ts`. Malicious input containing `</script>` could terminate the script block and execute arbitrary JS.
**Learning:** `JSON.stringify` does not escape HTML-sensitive characters like `<` and `/`. Embedding JSON in HTML requires additional escaping.
**Prevention:** Implemented `safeJsonStringify` which escapes `<`, `>`, `/`, `\u2028`, and `\u2029` to their Unicode equivalents. Always use this helper when embedding JSON in HTML.
