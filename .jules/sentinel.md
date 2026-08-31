## 2024-05-01 - Fix weak randomness in attachment IDs

**Vulnerability:** Weak randomness (`Math.random()`) was used to generate attachment IDs in `ui/src/ui/views/chat.ts`.
**Learning:** `Math.random()` should be avoided for generating tokens or IDs, even if they are just attachment IDs, as they can lead to collisions.
**Prevention:** Use a secure UUID generator like `generateUUID` which falls back to cryptographically secure methods if available.
