## 2023-10-27 - Predictable Session Slugs Vulnerability

**Vulnerability:** Weak random generation (`Math.random()`) used for creating session IDs.
**Learning:** `Math.random()` is not cryptographically secure, and can lead to predictable identifiers which could be guessed by an attacker to access other sessions.
**Prevention:** Always use `node:crypto` features like `crypto.randomUUID()` or `crypto.randomBytes()` when generating session IDs, tokens, or temporary file paths.
