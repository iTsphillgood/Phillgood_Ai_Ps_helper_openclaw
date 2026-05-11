## 2025-03-09 - Insecure Randomness in Frontend UUIDs

**Vulnerability:** The frontend code in `chat.ts` used `Math.random().toString(36).slice(2, 9)` along with `Date.now()` to generate attachment IDs instead of a cryptographically secure method.
**Learning:** This existed because standard browser APIs were bypassed or ignored for temporary IDs, underestimating the predictability of `Math.random()` and `Date.now()`.
**Prevention:** Always use the dedicated, central `generateUUID` function provided by `ui/src/ui/uuid.ts` when creating IDs in the frontend, which handles secure randomness safely across environments.
