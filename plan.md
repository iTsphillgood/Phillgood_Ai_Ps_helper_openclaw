1. **Update `formatUsd` in `src/utils/usage-format.ts`**
   - Intercept zero value (`0`) explicitly and return the string `"Free"`.
   - Ensure the logic respects that behavior, helping users with local free models immediately recognize costs aren't accumulating for free tokens.
2. **Update `formatCost` in `ui/src/ui/views/usage-metrics.ts`**
   - Intercept zero value (`0`) explicitly and return the string `"Free"`.
   - Update tests if applicable (note: I'll check if tests need modification, although `usage-format.test.ts` may not explicitly test 0 today, I will add it).
3. **Add tests to `src/utils/usage-format.test.ts`**
   - Assert `formatUsd(0)` returns `"Free"`.
4. **Run `pnpm lint` and `pnpm test`**
   - Ensure tests pass and the new code obeys the style guidelines.
5. **Run `pre_commit_instructions`**
   - Complete pre commit steps to make sure proper testing, verifications, reviews and reflections are done.
