
## 2024-03-15 - [UI] Memoize complex message derivations to prevent re-evaluation on re-render
**Learning:** During chat message rendering and streaming updates, deriving data like `extractImages` and `extractToolCards` from the message object adds unnecessary overhead when repeatedly executed, leading to jank in UI. We can leverage `WeakMap` to securely cache these computations keyed to the message object itself, matching the strategy used in `extractTextCached`.
**Action:** When implementing new derived properties that are pulled from a stable object instance (like `message.content`), always consider wrapping the extraction function with a simple `WeakMap` cache to instantly optimize high-frequency rendering paths without deep React/Lit memoization hacks.
