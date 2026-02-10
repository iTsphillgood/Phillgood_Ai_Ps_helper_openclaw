## 2026-01-30 - XSS in HTML Injection
**Vulnerability:** JSON.stringify inside <script> tags allows breaking out of string literals via </script>.
**Learning:** Standard JSON serialization is not safe for embedding in HTML contexts.
**Prevention:** Use a safe serializer that escapes <, >, /, and line separators.
