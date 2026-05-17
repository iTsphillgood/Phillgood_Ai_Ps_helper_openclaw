## 2024-05-18 - Fix weak random generation in UI attachment IDs

**Vulnerability:** Weak random number generation using `Math.random()` in frontend attachment ID generation (`ui/src/ui/views/chat.ts`).
**Learning:** The UI codebase contains a centralized `generateUUID` function in `ui/src/ui/uuid.ts` that safely falls back when `crypto` APIs are missing, which should be used instead of inline `Math.random()` calls.
**Prevention:** Always use `generateUUID` from `ui/src/ui/uuid.ts` for identifier generation in frontend components to ensure cryptographic security and consistent fallback handling.
