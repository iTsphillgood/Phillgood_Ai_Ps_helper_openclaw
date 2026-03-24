## 2024-05-24 - Improve cost UX for free models
**Learning:** Displaying exact $0.0000 costs for free models is unintuitive and confusing to users.
**Action:** When `formatUsd` receives an exact `0` (like from local models or completely free services), return "Free" instead of standard precision formats. This improves clarity for local model usage.
