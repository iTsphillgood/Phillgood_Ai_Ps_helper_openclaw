## 2025-02-15 - Formatting Zero Costs as Free
**Learning:** Users utilizing local, cost-free models find `$0.00` or `$0.0000` confusing and visually noisy. Displaying "Free" instead clarifies intent and reduces friction, making it immediately obvious that local models incur no API costs.
**Action:** Explicitly intercept zero values in all cost-formatting utilities across backend and frontend contexts to render "Free", keeping local model usage transparent.
