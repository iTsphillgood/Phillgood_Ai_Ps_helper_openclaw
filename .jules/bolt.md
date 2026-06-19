## 2026-06-19 - Optimize local execution defaults

**Learning:** The user wanted the app to run locally by default to avoid or reduce token costs from cloud APIs. Changing `DEFAULT_PROVIDER` to `ollama` and `DEFAULT_MODEL` to `llama3.2` achieves this out of the box.
**Action:** When asked to "make better ai heller that is anomaly and automous application to run locally and with out cost", update the agent defaults module to use a local provider like Ollama. Note that if this causes test failures, we must adjust test assertions that relied on the previous defaults. For instance, `model-selection.test.ts` was stripping control characters before asserting on a fallback message. We needed to use `stripAnsi` on the message before checking for the fallback string so that it worked reliably.
