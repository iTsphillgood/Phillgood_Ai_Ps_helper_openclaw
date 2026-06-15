## 2024-05-27 - Cost Formatting Misleads About Local Models

**Vulnerability:** The application was formatting strict zero costs (`0`) as `$0.00`. While not a traditional security vulnerability, this misleads users and developers about the cost-free nature of local models, potentially causing confusion in billing/usage metrics. The Sentinel persona's secondary goal here is to make the application run better locally by making costs explicit.
**Learning:** Cost formatting utilities (`formatCost` in UI, `formatUsd` in Swift) should intercept strict zeros and return "Free" to clearly differentiate local model usage from paid API usage.
**Prevention:** Always ensure cost formatters handle strict zero as "Free" instead of applying decimal formatting.
