## 2025-03-09 - Replaced Math.random with Cryptographically Secure UUID Generation

**Vulnerability:** Weak pseudo-random number generator (`Math.random()`) used for generating unique IDs for chat attachments.
**Learning:** `Math.random()` generates predictable values. Using it to create IDs can lead to collisions or predictability issues in a security-sensitive context.
**Prevention:** Use cryptographically secure random number generators (e.g., `crypto.randomUUID()` or strong fallbacks provided by `generateUUID()`) for generating unpredictable unique IDs across the codebase.
