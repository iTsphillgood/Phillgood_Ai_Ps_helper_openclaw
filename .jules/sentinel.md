## 2024-11-20 - Weak Random UUID Generation in Frontend

**Vulnerability:** Weak, predictable random token generated using Math.random and Date.now().
**Learning:** Math.random() is computationally predictable and should not be used when security boundaries depend on unguessable values like IDs.
**Prevention:** Always use cryptographically secure RNGs, such as crypto.randomUUID() or our centralized generateUUID helper in the UI.
