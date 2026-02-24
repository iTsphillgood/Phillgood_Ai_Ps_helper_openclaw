# Sentinel's Journal

## 2025-01-30 - Control UI XSS Vulnerability
**Vulnerability:** Found a Stored XSS vulnerability in `src/gateway/control-ui.ts` where `assistantName` and other configuration values were injected into an inline `<script>` tag using `JSON.stringify`. This allowed an attacker to break out of the script block using `</script>` and execute arbitrary JavaScript.
**Learning:** `JSON.stringify` does not escape HTML-sensitive characters like `<`, `>`, `/`, `\u2028`, and `\u2029`. When injecting JSON directly into an HTML `<script>` block, these characters must be escaped to prevent the browser from interpreting them as HTML tags or line terminators.
**Prevention:** Always use a `safeJsonStringify` helper that escapes these characters (e.g., `<` to `\u003c`) when embedding JSON in HTML contexts. Additionally, applying `Content-Security-Policy` headers can mitigate the impact of such injections.
