
## 2024-05-19 - Use WeakMap for caching expensive computations during chat rendering
**Learning:** In high-frequency rendering paths like UI message rendering in React/Lit components, `extractToolCards` and `extractImages` parse messages repeatedly during re-renders, causing performance bottlenecks especially for large chats.
**Action:** Use a `WeakMap` to cache derived data directly keyed on the immutable message object reference, converting `extractToolCards` to `extractToolCardsCached` and `extractImages` to `extractImagesCached` to bypass expensive JSON parsing and traversal logic on subsequent renders.
