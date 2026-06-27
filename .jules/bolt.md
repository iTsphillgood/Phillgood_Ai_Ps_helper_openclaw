## 2024-03-09 - Optimize local execution defaults

**Learning:**
The application was using `anthropic` and `claude-opus-4-6` as the default models. This implies external API calls that incur cost and latency.

**Action:**
Changed the default provider to `ollama` and default model to `llama3.2` to prioritize local, cost-free execution.
