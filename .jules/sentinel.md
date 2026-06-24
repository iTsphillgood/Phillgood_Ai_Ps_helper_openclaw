## 2024-05-09 - Replace weak PRNG in UI attachment IDs

**Vulnerability:** Weak PRNG (`Math.random()`) used for generating attachment IDs in `ui/src/ui/views/chat.ts`.
**Learning:** `Math.random()` can be predictable, potentially leading to brute-force or guessing attacks if attachment IDs are exposed or rely on unpredictability.
**Prevention:** Use a cryptographically secure method like `generateUUID` for generating unique identifiers.
