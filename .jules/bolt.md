## 2026-01-30 - Caching Context Dependency
**Learning:** Caching ID mappings (like LID to Phone) must respect the `authDir` context. A simple ID-based cache key is insufficient because the same ID might resolve differently (or not at all) depending on the active session directory.
**Action:** Always include context-defining parameters (like `authDir`) in cache keys when caching file-based lookups that depend on dynamic paths.
