## 2024-05-18 - Display "Free" for $0 costs

**Learning:** This codebase places a high priority on zero-cost, local LLM execution. Because many local models cost $0.00 to run, showing "$0.00" everywhere is less clear than explicitly showing "Free".
**Action:** When working on cost formatting, explicitly intercept 0 values and return "Free" instead of formatted decimals.
