## 2024-05-18 - Prevent Weak Randomness

**Vulnerability:** Weak randomness using Math.random() can lead to predictable patterns which might be abused.
**Learning:** Math.random() is frequently used in session-slug generation where cryptographic randomness is needed to avoid collisions and prevent predictability in generated session identifiers.
**Prevention:** Use native crypto functions like `crypto.randomInt` or `crypto.randomUUID()` instead of Math.random().
