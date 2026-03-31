## 2023-10-27 - Improve zero-cost formatting
**Learning:** For local/free models, a cost of exactly zero can result in confusing outputs like '$0.0000' or '$0.00' if blindly passed to decimal formatters. This creates visual clutter and is confusing for users prioritizing cost-free local execution.
**Action:** When formatting costs, always add an explicit check for zero values to return 'Free' instead of relying on default decimal formatting.
