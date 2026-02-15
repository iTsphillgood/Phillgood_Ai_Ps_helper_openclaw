## 2026-01-30 - XSS in Config Injection
**Vulnerability:** Unescaped JSON injection in `injectControlUiConfig` in `src/gateway/control-ui.ts` allowed breaking out of `<script>` tags via `</script>` in user-controlled fields (e.g., `assistantName`).
**Learning:** `JSON.stringify` produces valid JSON, but when embedded in HTML `<script>` tags, specific sequences like `</script>` are processed by the HTML parser before JS execution.
**Prevention:** Use a `safeJsonStringify` helper that escapes HTML-sensitive characters (`<`, `>`, `\u2028`, `\u2029`) into their Unicode equivalents (`\u003c`, `\u003e`, etc.) when embedding JSON in HTML.
