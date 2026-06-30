## 2025-03-08 - Optimize local execution defaults
**Learning:** Found that the default models were set to anthropic claude-opus-4-6, which can incur costs and affect local testing latency. The formatting of costs was also strictly showing "$0.00" for free local models, missing an opportunity for clear UI representation.
**Action:** Changed the default provider to 'ollama' and default model to 'llama3.2' to prioritize zero-cost, lower-latency local execution by default. Updated the `formatCost` function to explicitly return "Free" when cost is 0.
