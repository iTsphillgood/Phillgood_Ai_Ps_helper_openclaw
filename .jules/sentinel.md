## 2026-01-30 - JSON.stringify XSS in Script Tags
**Vulnerability:** XSS vulnerability where user input embedded in a `<script>` tag via `JSON.stringify` could break out of the script context using `</script>`.
**Learning:** `JSON.stringify` does not escape HTML characters like `<` and `>`, assuming the context is purely JS, but when embedded in HTML, the HTML parser processes `</script>` first.
**Prevention:** Use a `safeJsonStringify` helper that escapes `<`, `>`, `\u2028`, and `\u2029` to unicode sequences.
