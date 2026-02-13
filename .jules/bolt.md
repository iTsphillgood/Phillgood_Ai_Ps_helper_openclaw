## 2026-01-30 - Lit Re-rendering Optimization
**Learning:** `lit-html`'s `repeat` directive is efficient, but constructing the array of items to iterate over can be expensive if done on every render, especially if the array is large or involves object creation/transformation.
**Action:** When using `lit`, memoize expensive data transformation functions that feed into templates, especially if they run on every state update (like keystrokes in a chat input). Simple memoization based on input props identity/value can yield massive performance gains (e.g. 100x faster in `buildChatItems`).
