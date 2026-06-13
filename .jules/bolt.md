## 2024-05-24 - Optimize local execution defaults

**Learning:** Local models like llama3.2 provide cost-free execution alternatives, and explicitly formatting zero costs as "Free" improves visibility of local usage without breaking downstream numeric expectations if handled at the formatting layer.
**Action:** Always maintain legacy fallbacks when updating default model catalog entries, and intercept zero values at the formatting layer for UI representation.
