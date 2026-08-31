## 2024-05-24 - Intercepting zero costs for local model context

**Learning:** Users often run models locally, which incur no API costs. Displaying "$0.00" can cause unnecessary anxiety or confusion about hidden fees.
**Action:** Explicitly format strict `0` costs as "Free" across UI metrics to clearly communicate cost-free local execution.
