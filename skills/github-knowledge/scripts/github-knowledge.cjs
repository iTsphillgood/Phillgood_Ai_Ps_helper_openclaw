const fs = require("fs/promises");
const path = require("path");
const { execFile } = require("child_process");
const util = require("util");

const execFileAsync = util.promisify(execFile);

async function main() {
  const target = process.argv[2];
  if (!target) {
    console.error("Usage: node github-knowledge.cjs <url-or-path>");
    process.exit(1);
  }

  let repoPath = target;
  let isTemp = false;

  if (target.startsWith("http")) {
    // Clone to a temporary directory securely
    repoPath = await fs.mkdtemp(path.join(require("os").tmpdir(), "gh-knowledge-"));
    isTemp = true;
    try {
      await execFileAsync("git", ["clone", "--depth", "1", target, repoPath]);
    } catch (e) {
      console.error("Failed to clone repository");
      process.exit(1);
    }
  }

  try {
    await processDirectory(repoPath, repoPath);
  } catch (e) {
    console.error("Error processing directory:", e);
  } finally {
    if (isTemp) {
      await fs.rm(repoPath, { recursive: true, force: true });
    }
  }
}

async function processDirectory(dir, baseDir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;

    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      await processDirectory(fullPath, baseDir);
    } else if (entry.isFile()) {
      try {
        const content = await fs.readFile(fullPath, "utf8");
        // Very basic binary check
        if (!content.includes("\x00")) {
          const relPath = path.relative(baseDir, fullPath);
          console.log(`\n\n### File: ${relPath}\n\`\`\`\n${content}\n\`\`\`\n`);
        }
      } catch (e) {
        // Ignore read errors for individual files
      }
    }
  }
}

main();
