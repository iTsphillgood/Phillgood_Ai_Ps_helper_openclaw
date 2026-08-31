## 2024-04-25 - Replace Math.random() with cryptographically secure random generation
**Vulnerability:** Weak PRNG (`Math.random()`) used to generate random parts of approval IDs in `extensions/tlon/src/monitor/approval.ts`.
**Learning:** `Math.random()` provides predictable values and should not be used for security tokens, IDs, or temp files.
**Prevention:** Always use `node:crypto`'s `randomBytes` or `randomUUID` for generating unguessable strings and tokens.
