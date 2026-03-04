## 2024-03-04 - [UI Caching Improvement]

**Learning:** Found multiple places in `ui/src/ui/chat/grouped-render.ts` where expensive extractions (`extractToolCards`, `extractImages`) were being called on messages on every render without caching, while `extractText` and `extractThinking` were already properly cached using `WeakMap` in `ui/src/ui/chat/message-extract.ts`.
**Action:** Applied the same `WeakMap` caching strategy to `extractToolCards` and `extractImages` since message objects are immutable within the UI and this prevents redundant calculations during chat UI updates.
