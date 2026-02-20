## 2026-02-04 - jidToE164 Regex Constraint
**Learning:** `jidToE164` in `src/utils.ts` enforces strict numeric format for LIDs via regex `^(\d+)(?::\d+)?@(lid|hosted\.lid)$`.
**Action:** When testing LID logic, always use numeric strings (e.g., `123456`) for LID identifiers, otherwise the function returns `null` immediately, bypassing lookup logic.
