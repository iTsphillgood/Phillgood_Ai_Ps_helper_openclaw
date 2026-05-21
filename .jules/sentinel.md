## 2024-05-20 - Math.random() usage for IDs in UI

**Vulnerability:** Weak randomness used for generating attachment IDs (`Math.random()`).
**Learning:** It's tempting to use `Math.random()` for quick client-side ID generation, but it can lead to predictable IDs and potential collision or security issues.
**Prevention:** Always use cryptographically secure UUID generators like the centralized `generateUUID` function, even for seemingly low-impact client-side IDs.
