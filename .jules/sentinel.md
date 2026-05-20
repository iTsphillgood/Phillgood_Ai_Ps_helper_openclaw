## 2024-05-15 - Insecure attachment ID generation

**Vulnerability:** Found `Date.now() + Math.random()` pattern for attachment ID generation in `ui/src/ui/views/chat.ts`.
**Learning:** This weak PRNG is guessable and does not guarantee uniqueness, potentially leading to collision or ID guessing.
**Prevention:** Always use `crypto.randomUUID()` or a secure fallback when generating IDs. The central `generateUUID` utility should be used instead.
