const fs = require('fs');

let testFile = fs.readFileSync('src/utils/usage-format.test.ts', 'utf8');
testFile = testFile.replace(
  'expect(formatUsd(0.0042)).toBe("$0.0042");',
  'expect(formatUsd(0.0042)).toBe("$0.0042");\n    expect(formatUsd(0)).toBe("Free");'
);
fs.writeFileSync('src/utils/usage-format.test.ts', testFile);
