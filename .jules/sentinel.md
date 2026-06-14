## 2024-05-24 - Default paid model usage

**Vulnerability:** The application defaults to expensive, hosted models (claude-opus) and represents zero cost local model execution as '$0.00' instead of a clear indicator.
**Learning:** This discourages safe, private local execution of code and models, and obfuscates when operations are truly free vs low-cost.
**Prevention:** Update defaults to use local ollama with llama3.2 and explicitly intercept zero values in cost formatting across TypeScript and Swift implementations.
