## 2024-05-18 - Display "Free" for Zero Cost Items

**Learning:** Local models frequently report zero cost, but formatting routines were still displaying "$0.00" or "$0.0000", which can confuse users utilizing completely free models.
**Action:** Always intercept zero values in cost formatting utilities (e.g. `formatCost`, `formatUsd`) and return the string 'Free' instead of raw decimal outputs.
