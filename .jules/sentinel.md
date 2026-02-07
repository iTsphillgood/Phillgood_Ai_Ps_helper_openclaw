## 2026-02-07 - [XSS] Safe JSON Injection into HTML
**Vulnerability:** `JSON.stringify` alone is unsafe for injecting data into HTML `<script>` tags because it doesn't escape characters like `<` and `/`, allowing attackers to break out of the script context (e.g., via `</script>`).
**Learning:** Standard JSON serialization is insufficient for HTML contexts.
**Prevention:** Use `safeJsonStringify` (located in `src/gateway/safe-json.ts`) which escapes HTML-sensitive characters (`<`, `>`, `/`) and line separators (`\u2028`, `\u2029`) when embedding JSON in HTML.
