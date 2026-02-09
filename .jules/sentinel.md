## 2026-01-30 - XSS in Control UI Injection
**Vulnerability:** Configuration data (`assistantName`, `assistantAvatar`) was injected into the Control UI HTML using `JSON.stringify` inside a `<script>` tag. This allowed XSS via inputs like `</script><script>alert(1)</script>`.
**Learning:** `JSON.stringify` is safe for JSON context but NOT for HTML script context because it does not escape HTML-significant characters like `<` and `/`.
**Prevention:** Use `safeJsonStringify` (or equivalent HTML-safe serializer) when embedding JSON in HTML, ensuring characters like `<` and `/` are unicode-escaped (`\u003c`, `\u002f`).
