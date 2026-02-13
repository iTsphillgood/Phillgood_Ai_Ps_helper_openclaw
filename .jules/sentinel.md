## 2026-02-15 - Unsafe JSON Injection in HTML Templates
**Vulnerability:** `JSON.stringify` used directly in `<script>` tags in `src/gateway/control-ui.ts` allowed XSS via `</script>` injection in `assistantName` and other fields.
**Learning:** The codebase has multiple ad-hoc implementations of JSON serialization (e.g., in `src/agents/cache-trace.ts`). The lack of a centralized, secure utility led to this vulnerability in the gateway.
**Prevention:** Centralize `safeJsonStringify` in a shared utility (e.g., `src/utils.ts`) and enforce its usage for all HTML injection points to ensure consistent escaping of HTML-sensitive characters.
