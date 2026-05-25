## 2024-05-25 - Weak Random Number Generation in UI Attachment IDs

**Vulnerability:** Weak random number generation using `Math.random()` in `generateAttachmentId()` (`ui/src/ui/views/chat.ts`).
**Learning:** `Math.random()` was used for identifier generation, which is predictable and insufficient for security contexts like attachment IDs. The UI codebase provides a centralized `generateUUID` utility in `ui/src/ui/uuid.ts` specifically designed for secure ID generation.
**Prevention:** Always use `generateUUID` from `uuid.ts` for generating IDs in the frontend UI codebase rather than using `Math.random()` inline.
