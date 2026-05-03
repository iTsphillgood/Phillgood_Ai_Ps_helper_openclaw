## 2026-03-09 - Displaying "Free" instead of zero cost

**Learning:** When users utilize local, cost-free models, presenting costs as "$0.00" or "$0.0000" lacks clarity and can cause unnecessary confusion. Explicitly labeling zero costs as "Free" provides a delightful and reassuring UX micro-interaction.
**Action:** Explicitly intercept zero values in cost formatting functions across all environments and return the string 'Free' instead of raw decimal outputs.
