## 2024-05-18 - Math.random() usage for IDs

**Vulnerability:** Weak cryptographical PRNG (Math.random()) used to generate UUIDs in frontend UI (`ui/src/ui/views/chat.ts`).
**Learning:** Hardcoding token generation logic directly within UI component bypasses existing secure ID generation logic (`ui/src/ui/uuid.ts`).
**Prevention:** Use central `generateUUID` function for secure ID generation in all UI code.
