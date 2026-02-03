## 2026-01-30 - Missing HTTP Security Headers

**Vulnerability:** The gateway HTTP server lacked basic security headers like `Content-Security-Policy`, `X-Content-Type-Options`, `X-Frame-Options`, and `Referrer-Policy`.
**Learning:** `src/gateway/server-http.ts` constructs a raw `node:http` server but didn't include middleware or logic to set these headers by default.
**Prevention:** Added a block to set these headers at the beginning of `handleRequest` in `src/gateway/server-http.ts`.
