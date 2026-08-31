1. **Goal**: Enhance performance by caching derived message data (images and tool cards) using `WeakMap`, mirroring the strategy already used for extracting text and thinking tags.

2. **Actions**:
    - **`ui/src/ui/chat/grouped-render.ts`**:
      - Create `extractImagesCached` similar to `extractTextCached`. Use a `WeakMap<object, ImageBlock[]>` to cache the result of `extractImages`.
      - Update `extractImages(message)` to use the cached version.
    - **`ui/src/ui/chat/tool-cards.ts`**:
      - Create `extractToolCardsCached` similar to `extractTextCached`. Use a `WeakMap<object, ToolCard[]>` to cache the result of `extractToolCards`.
      - Update `extractToolCards(message)` calls to use the cached version.
    - Update `ui/src/ui/chat/grouped-render.ts` to import `extractToolCardsCached`.

3. **Metrics**:
    - Reduces recalculation of images and tool cards on high-frequency renders. High-frequency re-renders inside `renderGroupedMessage` will no longer repeatedly invoke `extractImages` and `extractToolCards`.

4. **Verify**:
    - Create/run targeted unit tests to verify the cache.
    - Ensure everything builds and `pnpm test` passes.
