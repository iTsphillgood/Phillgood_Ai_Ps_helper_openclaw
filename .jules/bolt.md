## 2026-01-30 - Markdown Cache Sizing
**Learning:** Cache limits must exceed the working set size to be effective. In a chat UI with virtualization or a render limit (e.g., 200 messages), if the cache size equals the render limit (200), any additional derived content (thinking blocks, tool outputs) will cause cache thrashing on every re-render.
**Action:** Ensure cache sizes have sufficient headroom (e.g., 2x-5x) above the worst-case single-frame working set.
