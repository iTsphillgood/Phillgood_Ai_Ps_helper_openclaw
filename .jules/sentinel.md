## 2024-05-19 - Insecure Random UUID Generation Fallback

**Vulnerability:** A weak pseudo-random number generator (`Math.random()`) was being used as a fallback for generating UUIDs in `ui/src/ui/uuid.ts` and `assets/chrome-extension/background.js`.
**Learning:** `Math.random()` provides predictable, non-cryptographically secure values. Relying on it to generate security-sensitive tokens, identifiers, or session IDs can lead to token collisions and potential session hijacking or insecure direct object references (IDOR), especially in extensions or shared UI contexts.
**Prevention:** Avoid weak random generators for cryptographic or security purposes. Use native, cryptographically secure functions like `crypto.randomUUID()` or `crypto.getRandomValues()`.
