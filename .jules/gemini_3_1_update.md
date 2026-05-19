## 2024-05-19 - Update Gemini models to 3.1

**Learning:** Legacy model aliases should be mapped to the closest current equivalent model when the underlying catalog rotates model versions.
**Action:** Always maintain backward compatibility for old aliases (e.g. `gemini`, `gemini-2.5`) when updating default models, and carefully replace all static string references to the old IDs. Also remember to remove scratchpad script files from the index before running code review.
