## 2023-10-25 - Use Cryptographically Secure Random Number Generator in Tlon approval monitor

**Vulnerability:** Weak random number generation using `Math.random()` to generate approval IDs, making them predictable and potentially allowing bypassing/spoofing of DM, channel, and group approval requests.
**Learning:** `Math.random()` should never be used for security-sensitive tokens, IDs, or identifiers. Node's `node:crypto` provides strong secure primitives that must be used.
**Prevention:** Use `randomUUID()` from `node:crypto` or `randomBytes().toString("hex")` instead of `Math.random()` for all ID generations to avoid predictability.
