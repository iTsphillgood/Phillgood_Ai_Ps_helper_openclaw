## 2024-05-15 - Insecure Randomness in UI Identifier Generation

**Vulnerability:** The UI generated IDs using Math.random() which is not cryptographically secure and can lead to predictable IDs and potential collision attacks.
**Learning:** Developers frequently default to Math.random() for quick ID generation, ignoring crypto APIs and centralized robust UUID generators present in the codebase.
**Prevention:** Always use centralized crypto-backed ID generators (e.g. generateUUID) for secure identifier generation in UI contexts.
