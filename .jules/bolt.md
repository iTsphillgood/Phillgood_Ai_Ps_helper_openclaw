## 2025-03-08 - WeakMap caching for Lit Reactivity Bypassing

**Learning:** This codebase uses a pattern of `WeakMap` caches keyed by stable object references (like the chat message object itself) to cache expensive derived data extraction like `extractToolCards` and `extractImages`. This avoids deep memoization inside Lit templates during high-frequency re-renders such as streaming updates or rapid scrolling.
**Action:** When working on rendering pipelines for complex objects in this codebase, explicitly consider extracting heavy data transformations into `WeakMap` caches rather than relying on component-level state or deep memoization limits.
