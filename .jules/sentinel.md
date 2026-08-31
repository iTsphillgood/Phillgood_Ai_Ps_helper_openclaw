## 2026-03-09 - Fix weak random generation in approval IDs

**Vulnerability:** Weak random generation (`Math.random()`) used for generating secure tokens (approval IDs) in `extensions/tlon/src/monitor/approval.ts`.
**Learning:** In the Tlon extension's approval flows, `Math.random()` was used for token generation, creating predictable IDs. We must remember to enforce `node:crypto` for all authorization/approval IDs.
**Prevention:** Always use native `node:crypto` methods (like `crypto.randomBytes(n).toString('hex')` or `crypto.randomUUID()`) to generate securely unguessable tokens instead of `Math.random()`.
