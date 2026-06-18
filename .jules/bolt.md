## 2024-05-15 - Optimize local execution defaults

**Learning:** Default models should prioritize free local execution (Ollama) rather than cloud APIs, and formatting of cost defaults to "$0.00" rather than an explicit "Free" string.
**Action:** Changed the default provider/model in src/agents/defaults.ts to ollama/llama3.2 and updated ui/src/ui/views/usage-metrics.ts to explicitly return 'Free' when n === 0.
