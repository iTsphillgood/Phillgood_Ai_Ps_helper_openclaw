## 2024-05-24 - Control UI XSS Prevention
**Vulnerability:** Control UI XSS Prevention
**Learning:** `safeJsonStringify` utility in `src/gateway/control-ui.ts` prevents XSS by escaping HTML-sensitive characters (`<`, `>`, `\u2028`, `\u2029`) in JSON strings.
**Prevention:** Use `safeJsonStringify` to escape HTML-sensitive characters when serializing JSON for HTML inclusion.
