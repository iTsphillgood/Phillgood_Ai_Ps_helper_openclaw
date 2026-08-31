## 2024-05-18 - Math.random() usage for tokens/IDs

**Vulnerability:** Weak random number generator (`Math.random()`) used for IDs and tokens.
**Learning:** `Math.random()` does not generate cryptographically secure numbers, making tokens or IDs predictable.
**Prevention:** Use `node:crypto` functions like `crypto.randomBytes(n).toString("hex")` or `crypto.randomUUID()` to generate random IDs, secrets, or tokens.
