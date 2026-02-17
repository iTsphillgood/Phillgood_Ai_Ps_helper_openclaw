## 2026-02-17 - HTML Injection via JSON.stringify
**Vulnerability:** Found a Cross-Site Scripting (XSS) vulnerability in `injectControlUiConfig` where `JSON.stringify` was used to inject configuration data into an HTML `<script>` block. This allowed attackers to break out of the script context using `</script>` and inject malicious HTML/JS.
**Learning:** `JSON.stringify` is safe for JSON contexts but NOT for HTML contexts when embedding data inside `<script>` tags, as it does not escape HTML control characters like `<` and `>`.
**Prevention:** Always use a safe serialization function (like `safeJsonStringify` which escapes `<` and `>`) when embedding JSON data into HTML, or use a Content Security Policy (CSP) to prevent inline script execution.
