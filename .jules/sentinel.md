## 2026-01-30 - Timing Attack on Token Verification

**Vulnerability:** The API token verification in `src/gateway/server-http.ts` was using a simple string comparison (`token !== hooksConfig.token`).
**Learning:** Even in high-level languages like JavaScript/TypeScript, standard string comparison operators (`===`, `!==`) are not constant-time and can leak information about the secret token through timing discrepancies, potentially allowing an attacker to guess the token byte-by-byte.
**Prevention:** Always use constant-time comparison functions (like `crypto.timingSafeEqual` in Node.js) when verifying secrets, passwords, or tokens. I implemented a `secureCompare` utility to handle this safely while gracefully handling length mismatches (accepting length leakage for API tokens).
