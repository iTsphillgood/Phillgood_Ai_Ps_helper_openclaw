## 2024-05-23 - Icon System Mismatch
**Learning:** The `iconForTab` function returns string keys (e.g., "messageSquare") that map to `lit-html` templates in `icons.ts`, but tests were expecting emoji strings (e.g., "💬"). This indicates a disconnect between the UI implementation (Lucide icons) and the test suite (legacy emojis).
**Action:** When working with icons, check `icons.ts` for the source of truth and ensure tests match the actual return values, not just visual expectations.
