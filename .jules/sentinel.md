## 2024-05-24 - Secure random generation for Approval IDs

**Vulnerability:** Weak PRNG (`Math.random()`) used for generating Tlon approval IDs.
**Learning:** Even for non-critical IDs, `Math.random()` shouldn't be used as it can lead to predictability and collisions.
**Prevention:** Use cryptographically secure generators like `crypto.randomUUID()` from `node:crypto` for all unique identifier generation needs in Node environments.
