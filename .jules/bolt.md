## 2024-06-01 - Formatting cost display

**Learning:** When formatting cost, explicitly intercept strict zero values (0) to output 'Free' rather than leaving them as '-bash.00' to clearly show cost-free local model usage across UI, apps and skills.
**Action:** Next time when optimizing local execution display, ensure zero costs explicitly display as 'Free' across the entire stack (TypeScript, Swift, Python).
