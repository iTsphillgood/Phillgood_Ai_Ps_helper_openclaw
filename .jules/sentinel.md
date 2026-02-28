## 2024-05-14 - [Missing Security Headers]
**Vulnerability:** The HTTP Gateway server does not add basic security headers (e.g., X-Content-Type-Options, X-Frame-Options) to HTTP responses.
**Learning:** The gateway server was created using the core `node:http` module and basic headers were not configured manually.
**Prevention:** Add default security headers to responses in the `handleRequest` function.
