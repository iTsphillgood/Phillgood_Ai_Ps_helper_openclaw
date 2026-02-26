## 2026-01-31 - [Local App Security Headers]
**Vulnerability:** Missing `X-Frame-Options` and other security headers on the Gateway HTTP server.
**Learning:** Local-first applications often neglect standard web security headers under the assumption of network isolation, leaving them vulnerable to attacks like Clickjacking or drive-by XSS if the user visits a malicious site while the local server is running.
**Prevention:** Enforce security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`) globally on all HTTP responses, regardless of the deployment mode (local or remote).
