## 2024-05-24 - Secure Frontend Identifier Generation

**Vulnerability:** Insecure randomness (`Math.random()`) was being used for generating ID strings for file attachments in the chat interface.
**Learning:** Hardcoded inline `Math.random()` patterns for ID generation are predictable and bypass centralized crypto fallback handling, reducing defense-in-depth on the frontend.
**Prevention:** Always use the centralized `generateUUID()` utility from `ui/src/ui/uuid.ts` for all identifier generation in the UI to ensure cryptographic security and proper fallbacks.
