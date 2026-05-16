## 2024-05-31 - [Math.random() Usage in Security Context]

**Vulnerability:** Usage of weak pseudo-random number generator (`Math.random()`) to generate UUIDs/security tokens, session slugs, and connection request IDs.
**Learning:** `Math.random()` lacks sufficient entropy and predictability, making IDs vulnerable to guessing or collision attacks, which can compromise security or integrity in the case of IDs, connection tokens, and session references. Found instances in frontend views, shared bootstrapper, extensions, and more.
**Prevention:** Always use cryptographically secure generation (e.g., `globalThis.crypto.randomUUID()` or `node:crypto`) for any security-sensitive identifiers. Use the existing `generateUUID` shared module instead of inline generation.
