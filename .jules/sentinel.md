## 2024-05-24 - Fix weak randomness in Tlon approval IDs

**Vulnerability:** Weak randomness used for approval ID generation (`Date.now() + Math.random()`) in `extensions/tlon/src/monitor/approval.ts`.
**Learning:** Tlon Urbit channel IDs and approval tokens were using weak random generation, which could be predictable. The codebase has a custom guardrail against this pattern.
**Prevention:** Use native `node:crypto` library functions like `crypto.randomBytes(n).toString('hex')` or `crypto.randomUUID()` instead of `Math.random()` for token and ID generation.
