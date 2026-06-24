## 2024-03-24 - Show Free Costs Explicitly

**Learning:** Users running local models might see a cost of "$0.00" which can be ambiguous (is it a rounding error or truly free?). Explicitly labeling it "Free" when the cost is exactly 0 improves clarity and gives users confidence that they are not incurring charges when using local models like Ollama.
**Action:** Update the `formatCost` utility to return "Free" when the numeric value is exactly 0. This change automatically propagates to all cost breakdown views, summaries, and tooltips throughout the app.
