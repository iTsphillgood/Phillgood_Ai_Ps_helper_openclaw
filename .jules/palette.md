## 2024-05-15 - Improving UX for local/free models

**Learning:** When displaying costs for local or free models, showing exactly $0.0000 can be confusing or look like a missing value to users. It lacks the clarity of simply stating that the model is free to use.

**Action:** Update the cost formatting logic to return "Free" instead of $0.0000 when the calculated cost is exactly 0. This improves UX by making the intention explicit.
