## 2024-05-24 - Contextual ARIA Labels for Repeating UI Elements

**Learning:** Generic 'x' icons or generic text like 'Remove filter' inside repeating elements (e.g., filter chips for Days, Hours, Sessions) lack context for screen reader users, who may navigate interactively by jumping between buttons. They need to know _what_ they are removing.
**Action:** Always provide a specific, contextual `aria-label` (e.g., `aria-label="Remove Days filter"`) rather than relying solely on a generic title or relying on the visual proximity of the surrounding text.
