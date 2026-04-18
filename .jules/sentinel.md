## 2024-05-18 - [Weak PRNG Usage]
**Vulnerability:** Weak PRNG (`Math.random()`) used for token/ID generation in chat attachments.
**Learning:** `Math.random()` generates predictable values. When used for IDs or tokens, it can lead to collisions or predictability.
**Prevention:** Always use cryptographically secure PRNGs (e.g., `generateUUID()` or `crypto.getRandomValues()`) for generating any identifiers.
