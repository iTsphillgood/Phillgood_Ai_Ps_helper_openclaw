## 2024-05-18 - Weak Random Number Generation in Approval IDs

**Vulnerability:** Approval IDs for sensitive actions (like DM/group invites) were generated using `Math.random().toString(36).substring(2, 6)`.
**Learning:** `Math.random()` is not cryptographically secure, meaning generated IDs could theoretically be predicted, allowing an attacker to spoof approval IDs.
**Prevention:** Use `crypto.randomBytes(n).toString("hex")` or `crypto.randomUUID()` for all tokens, session IDs, and temporary file paths to ensure cryptographic randomness.
