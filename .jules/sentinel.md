## 2026-04-24 - [Replace weak randomness with crypto.randomUUID()]

**Vulnerability:** Weak randomness using Math.random() for security approval IDs in Tlon monitor.
**Learning:** Math.random() is predictable and unsuitable for generating authorization tokens or IDs that could be guessed or brute-forced. Additionally, converting an ID substring from base-36 to a base-16 equivalent while retaining the same substring length drastically reduces entropy. To maintain or increase entropy, longer substrings of cryptographically secure random data must be used.
**Prevention:** Always use node:crypto methods like randomUUID() or randomBytes() when generating IDs or tokens with security implications, and explicitly consider the base of the returned string (hex, base64, etc.) when deciding the necessary substring length to preserve unguessability.
