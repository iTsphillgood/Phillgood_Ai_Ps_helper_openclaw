## 2026-01-30 - Icon-Only Button Accessibility Pattern
**Learning:** The configuration form relies heavily on icon-only buttons (trash, plus, minus) for array and map manipulations without default `aria-label` or `title` attributes that are accessible to screen readers.
**Action:** Always verify `aria-label` presence when rendering icon-only buttons in `config-form.node.ts` and similar UI components.
