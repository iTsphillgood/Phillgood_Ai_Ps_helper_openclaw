## 2026-03-09 - Format zero-cost models as 'Free'
**Learning:** In the usage reporting UI, zero-cost models (like local open source models running via ollama) were displaying their usage cost as "$0.00". Displaying "$0.00" makes the cost seem like a calculation or a rounded fraction of a cent, whereas "Free" communicates explicitly that there's no charge.
**Action:** Always format a 0 cost value explicitly as the text "Free" rather than "$0.00".
