## 2024-05-17 - Replace weak random number generation for security IDs

**Vulnerability:** Weak pseudo-random number generator (Math.random()) used to create security-sensitive approval IDs in Tlon extension.
**Learning:** Using predictable randomness for identifiers used in authorization (like DM/Group approvals) can theoretically allow an attacker to guess pending IDs and spoof approvals.
**Prevention:** Always use cryptographically secure methods like `crypto.randomBytes` or `crypto.randomUUID()` when generating security-sensitive tokens, IDs, or secrets in Node environments.
