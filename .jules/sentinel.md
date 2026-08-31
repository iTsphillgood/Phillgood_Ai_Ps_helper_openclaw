## 2025-03-08 - Cryptographically Secure UUID/Randomness

**Vulnerability:** Weak random number generation using `Math.random()` to generate IDs.
**Learning:** `Math.random()` in JS is not cryptographically secure and can be predictable, which might allow ID guessing or collisions in larger environments.
**Prevention:** Use `generateUUID()` from `ui/src/ui/uuid.ts` or `crypto.getRandomValues()` instead of `Math.random()`.
