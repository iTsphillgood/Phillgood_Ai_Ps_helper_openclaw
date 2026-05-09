## 2024-05-10 - [Medium] Replace weak random generation for attachment IDs

**Vulnerability:** The application used `Math.random()` to generate IDs for chat attachments, which is cryptographically weak.
**Learning:** Even internal identifiers shouldn't rely on `Math.random()` as it lacks entropy and can lead to predictability, especially in frontend or isomorphic code where native node crypto methods aren't available.
**Prevention:** Use a centralized secure identifier generator (`generateUUID` from `uuid.ts`) instead of inline `Math.random()` for IDs.
