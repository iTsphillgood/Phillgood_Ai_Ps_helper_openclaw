## 2026-03-27 - Display "Free" instead of $0.0000 for zero-cost models
**Learning:** For zero-cost models (like local models), displaying "$0.0000" is visually cluttered and can confuse users about whether the model is actually free. Representing zero costs explicitly as "Free" improves clarity and user confidence.
**Action:** When formatting costs, always add an explicit check for zero values to return "Free" rather than blindly relying on decimal formatting.
