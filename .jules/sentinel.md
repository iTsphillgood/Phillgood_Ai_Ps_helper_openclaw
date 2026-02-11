## 2026-02-18 - XSS in Control UI Injection

**Vulnerability:** User-controlled configuration (assistant name/avatar) was injected into HTML using `JSON.stringify` inside a `<script>` tag, allowing attackers to break out of the script context.
**Learning:** `JSON.stringify` is not safe for embedding data directly into HTML script tags because it does not escape characters like `<`, `>`, and `/`.
**Prevention:** Use a `safeJsonStringify` helper that escapes HTML-sensitive characters when injecting JSON into HTML.
