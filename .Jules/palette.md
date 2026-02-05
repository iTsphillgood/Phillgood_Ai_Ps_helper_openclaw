## 2026-01-30 - Config Form Accessibility
**Learning:** The dynamic config form generator (`config-form.node.ts`) was rendering labels and inputs without `for`/`id` associations, reducing accessibility for screen readers and click-to-focus behavior.
**Action:** When working with dynamic form generation, always ensure a unique ID is generated for each field (e.g. from the data path) to link labels and inputs explicitly.
