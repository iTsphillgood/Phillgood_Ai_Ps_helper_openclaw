## 2024-04-26 - Insecure Randomness in Attachment ID Generation
**Vulnerability:** The application used `Math.random()` and `Date.now()` to generate unique attachment IDs (`generateAttachmentId` in `ui/src/ui/views/chat.ts`). `Math.random()` is a weak PRNG and produces predictable values, potentially leading to predictable ID generation.
**Learning:** For predictable identifier generation, specifically for UI/browser contexts, cryptographic functions should be used, but bundling native crypto is often tricky. The project has a unified `generateUUID` utility handling these fallbacks gracefully.
**Prevention:** Always use secure sources of randomness like `crypto.randomUUID()` or the project's wrapper `generateUUID` instead of `Math.random()` when generating identifiers or tokens.
