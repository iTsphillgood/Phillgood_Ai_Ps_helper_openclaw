#!/bin/bash
git checkout -b palette-free-costs
git add src/utils/usage-format.ts src/utils/usage-format.test.ts ui/src/ui/views/usage-metrics.ts apps/macos/Sources/OpenClaw/UsageCostData.swift src/cli/gateway-cli/register.option-collisions.test.ts .Jules/palette.md
git commit -m '🎨 Palette: Display "Free" instead of $0.00 for zero costs'
# Since `gh` is mocked/not available in this env, we just commit. If it were a real repo we would use `gh pr create`.
