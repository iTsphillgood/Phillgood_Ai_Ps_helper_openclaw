## 2024-05-18 - ⚡ Bolt: Optimize local execution defaults

**Learning:** Hardcoded model defaults and generic cost formatting obscure the intent to support free local execution environments like Ollama.
**Action:** Defaulted the system to use 'ollama'/'llama3.2' and updated all USD formatting layers (CLI, core util, MacOS Swift app, UI) to strictly evaluate 0 and return 'Free', reducing potential confusion regarding model operational costs.
