## 2024-05-18 - Prevent Weak Entropy in Frontend Security

**Vulnerability:** Weak identifier generation using `Math.random()` to generate IDs inside the UI codebase (`generateAttachmentId` in `ui/src/ui/views/chat.ts`).
**Learning:** `Math.random()` provides predictable pseudorandom output that is cryptographically insecure. While this specific instance may be low-impact, using weak generators establishes an anti-pattern.
**Prevention:** Rely on standard helpers like `generateUUID()` exported from `ui/src/ui/uuid.ts` when creating IDs in the UI codebase to ensure consistent and fallback-safe random UUID generation across environments, avoiding ad-hoc inline `Math.random()` usages.
