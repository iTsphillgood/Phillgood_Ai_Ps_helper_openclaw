1. **Update `ui/src/ui/views/usage-metrics.ts`**
   - In `formatCost`, check if `n === 0`. If true, return `"Free"` instead of formatting `$0.00`.
2. **Update `src/utils/usage-format.ts`**
   - In `formatUsd`, check if `value === 0`. If true, return `"Free"` instead of `$0.00`.
3. **Update `apps/macos/Sources/OpenClaw/UsageCostData.swift`**
   - In `CostUsageFormatting.formatUsd`, check if `value == 0`. If true, return `"Free"`.
4. **Run tests & linters**
   - Run `pnpm lint` and test the formatting utils using `pnpm test src/utils/usage-format.test.ts`.
5. **Add a test case in `src/utils/usage-format.test.ts`**
   - Validate `formatUsd(0)` returns `"Free"`.
6. **Complete pre-commit steps to ensure proper testing, verification, review, and reflection are done.**
7. **Submit the PR**
   - Branch: `palette/cost-formatting`
   - Title: `🎨 Palette: [UX improvement] Display zero cost as Free`
   - Description: Details about What, Why, and Impact.
