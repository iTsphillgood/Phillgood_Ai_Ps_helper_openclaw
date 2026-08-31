## 2025-05-14 - Format zero costs as "Free"
**Learning:** Users running local open-source models found output strings like "$0.00" confusing, implying a hidden or delayed charge. Representing zero costs explicitly as "Free" provides peace of mind and clearer feedback that usage is completely cost-free.
**Action:** When formatting monetary values, especially for potentially free operations (like local model inference), always explicitly handle the zero case and render it clearly as "Free".
