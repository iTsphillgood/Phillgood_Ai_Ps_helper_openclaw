## 2026-03-09 - Cost display for free local models

**Learning:** Local models are free, and showing "$0.00" or "$0.0000" can be confusing. It is better to explicitly intercept zero values and format them as "Free".
**Action:** When formatting costs, always explicitly check for a zero value and return "Free" instead of relying on decimal outputs.
