## 2026-01-30 - Model Selection Decoration
**Learning:** Config forms render small enums (<= 5) as segmented buttons instead of selects, bypassing standard `renderSelect` helpers.
**Action:** Ensure decoration logic (like emojis for models) is applied to both `renderSelect` and the segmented control rendering path.
