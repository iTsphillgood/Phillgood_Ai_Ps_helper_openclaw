## 2025-03-09 - Replace weak random generator in Tlon approval IDs

**Vulnerability:** The Tlon approval ID generation used `Math.random()`, which is a weak pseudo-random number generator, to generate a random identifier for approvals.
**Learning:** Using `Math.random()` for any security or uniqueness-related tokens or IDs can lead to predictable patterns and potential ID collisions.
**Prevention:** Always use `node:crypto` features, such as `crypto.randomBytes`, or `crypto.randomUUID()` when generating unique identifiers or tokens to ensure cryptographic strength.
