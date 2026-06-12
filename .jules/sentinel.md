## 2024-06-11 - Optimize local execution defaults and format zero cost

**Vulnerability:** Codebase assumes paid API costs which confuses local users.
**Learning:** Default providers and models were set to paid API values, causing zero cost runs to be formatted as $0.00.
**Prevention:** Always consider local execution environments and ensure that cost formatters can handle zero cost runs appropriately.
