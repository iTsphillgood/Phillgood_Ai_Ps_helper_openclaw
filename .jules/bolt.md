## 2024-05-18 - Optimize local execution defaults

**Learning:** The default provider and model are set to expensive Anthropic models (`claude-opus-4-6`), causing high cost and latency for local execution without explicit config.
**Action:** Update the default provider to `ollama` and model to `llama3.2` to prioritize local, cost-free execution.
