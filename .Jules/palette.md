## 2025-01-30 - Config Form Accessibility

**Learning:** The dynamic configuration form generation (`ui/src/ui/views/config-form.node.ts`) lacked a mechanism to associate labels with inputs and provide accessible names for icon-only buttons.
**Action:** Always use `getFieldId(path)` helper when rendering form nodes to ensure `id` and `for` attributes are linked. Ensure all button templates include `aria-label`.
