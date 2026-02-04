## 2026-01-30 - [High] XSS in Control UI Config Injection
**Vulnerability:** Control UI configuration injection used `JSON.stringify` directly within `<script>` tags, allowing attackers to break out of the script block using `</script>`.
**Learning:** `JSON.stringify` is not safe for embedding in HTML, even inside `<script>` tags, because it does not escape `/`, `<`, or `>`.
**Prevention:** Always use a safe JSON serializer that escapes HTML entities (unicode escapes) when embedding JSON in HTML.
