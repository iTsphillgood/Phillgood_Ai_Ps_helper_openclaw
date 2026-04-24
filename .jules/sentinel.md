## 2024-12-05 - Replace weak randomness with crypto.randomUUID()
**Vulnerability:** Usage of `Math.random()` and `Date.now().toString()` for generating identifiers, such as temporary file paths or session IDs.
**Learning:** These methods do not provide cryptographically secure randomness, making identifiers predictable and increasing the chance of collisions, which can lead to temp file overwrites or predictable session spoofing.
**Prevention:** Always use `node:crypto.randomUUID()` or `node:crypto.randomBytes(n).toString('hex')` for temporary file paths and identifiers in Node.js environments.
