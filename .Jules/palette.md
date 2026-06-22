## 2024-05-24 - Format 0 cost as Free
**Learning:** Displaying "$0.00" for 0 costs looks like a rounding error or negligible micro-cost. It does not clearly convey that a model is totally free to run locally. Explicitly displaying "Free" instead provides a much better cognitive experience for users deciding to use a free model.
**Action:** When working on cost metrics, evaluate whether cost is exactly 0 and if it makes more semantic and communicative sense to display a "Free" string instead of a zeroed out currency representation.
