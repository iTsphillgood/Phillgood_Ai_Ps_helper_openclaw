# Sentinel's Journal

CRITICAL SECURITY LEARNINGS ONLY.

Format: `## YYYY-MM-DD - [Title]
**Vulnerability:** [What you found]
**Learning:** [Why it existed]
**Prevention:** [How to avoid next time]`

## 2025-01-31 - [High] Fix XSS in Control UI config injection
**Vulnerability:** The Control UI configuration injection used `JSON.stringify` directly to embed user-controlled strings (assistant name/avatar) into a `<script>` block. This allowed an attacker with configuration access to inject arbitrary JavaScript via payloads containing `</script>`.
**Learning:** `JSON.stringify` produces valid JSON, but when embedded in HTML `<script>` tags, the sequence `</script>` terminates the script block regardless of quoting. Also, `\u2028` and `\u2029` are valid in JSON strings but can be treated as line terminators in JS, potentially causing syntax errors (though modern JS engines handle them, it's safer to escape).
**Prevention:** Always use a safe JSON serializer that escapes HTML-sensitive characters (`<`, `>`, `\u2028`, `\u2029`) when embedding JSON into HTML script contexts.
