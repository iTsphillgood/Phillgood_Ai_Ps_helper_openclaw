## 2023-10-25 - Local Execution Default Models
**Learning:** OpenClaw defaults to paid, cloud-hosted Anthropic models, whereas users may prefer zero-cost local execution (e.g., using Ollama) for autonomous workflows. Formatting costs identically between cloud and local executions can be misleading.
**Action:** Set default models to `ollama` and `llama3.2` for zero-cost operation and explicitly intercept zero costs in UI formatting functions to display 'Free' instead of '$0.00'.
