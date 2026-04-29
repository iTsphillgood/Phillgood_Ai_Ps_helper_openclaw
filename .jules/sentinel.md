## 2025-05-18 - Fix Weak Randomness in Session Slug Generator
**Vulnerability:** The session slug generator was using Math.random() for ID generation, which can be predictable and leads to potential weak session IDs.
**Learning:** For predictable IDs, using node:crypto module functions such as randomInt and randomBytes ensures cryptographic security, even for fallback names.
**Prevention:** Always use node:crypto's randomUUID, randomBytes, or randomInt rather than Math.random() when generating unguessable IDs, tokens, or temporary paths.
