import { execFile } from "child_process";
import * as fs from "fs";
import * as os from "os";
import * as path from "path";
import { promisify } from "util";
import { Toolbox } from "@agentclientprotocol/sdk";

const execFileAsync = promisify(execFile);

async function* walkDir(dir: string): AsyncGenerator<string> {
  const entries = await fs.promises.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const res = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if ([".git", "node_modules", "dist", "build", ".next"].includes(entry.name)) {
        continue;
      }
      yield* walkDir(res);
    } else {
      yield res;
    }
  }
}

// Simple heuristic to detect if a file is likely text or binary
function isLikelyBinary(buffer: Buffer): boolean {
  for (let i = 0; i < Math.min(buffer.length, 4000); i++) {
    if (buffer[i] === 0) return true; // NUL byte usually means binary
  }
  return false;
}

export function buildToolbox(): Toolbox {
  const toolbox = new Toolbox();

  toolbox.addTool(
    "convert_repo_to_markdown",
    "Clones a git repository or reads a local directory, converting all non-ignored text files into a single unified Markdown representation.",
    {
      source: {
        type: "string",
        description: "The git clone URL or local directory path.",
      },
    },
    async ({ source }) => {
      let isTemp = false;
      let targetDir = source;

      try {
        if (source.startsWith("http") || source.startsWith("git@")) {
          targetDir = fs.mkdtempSync(path.join(os.tmpdir(), "github-knowledge-"));
          isTemp = true;
          await execFileAsync("git", ["clone", "--depth", "1", source, targetDir]);
        }

        let markdownContent = `# Repository Context\n\n`;
        let totalFiles = 0;

        for await (const file of walkDir(targetDir)) {
          try {
            const buffer = await fs.promises.readFile(file);
            if (!isLikelyBinary(buffer)) {
              const content = buffer.toString("utf8");
              const relativePath = path.relative(targetDir, file);
              markdownContent += `## File: ${relativePath}\n\n\`\`\`\n${content}\n\`\`\`\n\n`;
              totalFiles++;
            }
          } catch (e) {
            // Ignore unreadable files
          }
        }

        if (totalFiles === 0) {
          markdownContent += `No readable text files found.`;
        }

        return {
          content: [
            {
              type: "text",
              text: markdownContent,
            },
          ],
        };
      } catch (err: any) {
        return {
          content: [
            {
              type: "text",
              text: `Error processing repository: ${err.message}`,
            },
          ],
        };
      } finally {
        if (isTemp && targetDir) {
          fs.rmSync(targetDir, { recursive: true, force: true });
        }
      }
    },
  );

  return toolbox;
}
