## 2024-06-25 - Secure Slug Generation

**Vulnerability:** Weak random slugs/IDs generated using Math.random() fallback in `src/agents/session-slug.ts`.
**Learning:** Weak randomness for IDs or slugs can lead to collisions or guessability. Node's native `crypto.randomUUID()` provides cryptographically secure tokens.
**Prevention:** Always use `crypto.randomUUID()` or crypto-backed methods for generating non-guessable strings instead of `Math.random()`.
