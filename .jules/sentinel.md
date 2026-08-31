## 2024-05-18 - Replace Math.random with secure token generators
**Vulnerability:** Weak PRNG `Math.random()` used for generating session IDs and UUIDs which lacks entropy and is predictable.
**Learning:** Reliance on built-in JS features rather than Node/Web crypto modules, exposing potential prediction vulnerabilities.
**Prevention:** Always use `generateUUID()` in frontend and `crypto.randomBytes()` in node.js backend environments instead of `Math.random()`.
