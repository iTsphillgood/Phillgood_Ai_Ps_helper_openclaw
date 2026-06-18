## 2026-03-09 - Local Execution and Cost Enhancements

**Vulnerability:** No vulnerability, this was a user requested enhancement. The project defaults were configured for anthropic and cost display was confusing for local/free usage as it formatted 0 to $0.00.
**Learning:** Default configurations can deter local usage. It's better to explicitly support a "Free" string for zero costs to clarify the financial impact of running local models.
**Prevention:** Consider free local models as the default starting point for agent toolkits.
