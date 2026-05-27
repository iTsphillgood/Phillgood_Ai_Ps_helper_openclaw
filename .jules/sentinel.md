## 2024-05-28 - Insecure random identifier generation in Chat View

**Vulnerability:** Weak identifier generation for chat attachments using `Math.random()`.
**Learning:** Math.random is not cryptographically secure and may allow for attachment id collisions or predictability. This was used because `generateUUID` was not locally available.
**Prevention:** Always rely on secure crypto functions such as `generateUUID` in `uuid.ts` which correctly attempts to fallback when unavailable instead of writing inline weak randomness.
