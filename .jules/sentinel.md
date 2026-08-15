## 2025-01-22 - [Insecure Randomness for Approval IDs]

**Vulnerability:** Approval IDs used `Math.random()`, making them predictable.
**Learning:** Using predictable randomness for security-related IDs (like approval tokens) can allow attackers to guess IDs and spoof approval responses.
**Prevention:** Always use `node:crypto` (`crypto.randomUUID()` or `crypto.randomBytes()`) for generating any IDs related to security or authorization.
