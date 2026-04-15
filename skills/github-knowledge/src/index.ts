import { execFile } from "child_process";
import fs from "fs/promises";
import os from "os";
import path from "path";
import { promisify } from "util";
import ignore from "ignore";

const execFileAsync = promisify(execFile);

export async function processGithubKnowledge(target: string): Promise<string> {
  const isUrl =
    target.startsWith("http://") || target.startsWith("https://") || target.startsWith("git@");

  let targetDir = target;
  let tempDir = "";

  if (isUrl) {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "github-knowledge-"));
    try {
      await execFileAsync("git", ["clone", "--depth", "1", target, tempDir]);
      targetDir = tempDir;
    } catch (error) {
      if (tempDir) {
        await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
      }
      throw new Error(`Failed to clone repository: ${(error as any).message}`);
    }
  }

  try {
    let output = `# Codebase: ${target}\n\n`;
    // @ts-ignore
    const ig = ignore.default ? ignore.default() : ignore();

    // Add default ignores
    ig.add([".git", "node_modules", "dist", "build", "*.log", "*.lock", "pnpm-lock.yaml"]);

    try {
      const gitignorePath = path.join(targetDir, ".gitignore");
      const gitignoreContent = await fs.readFile(gitignorePath, "utf-8");
      ig.add(gitignoreContent);
    } catch (e) {
      // No .gitignore found, ignore
    }

    async function walk(dir: string, baseDir: string) {
      const entries = await fs.readdir(dir, { withFileTypes: true });
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        const relPath = path.relative(baseDir, fullPath);

        if (ig.ignores(relPath)) {
          continue;
        }

        if (entry.isDirectory()) {
          await walk(fullPath, baseDir);
        } else if (entry.isFile()) {
          try {
            const content = await fs.readFile(fullPath, "utf-8");
            // basic binary check, if it contains null bytes it might be binary
            if (content.indexOf("\0") === -1) {
              output += `## File: ${relPath}\n\n\`\`\`\n${content}\n\`\`\`\n\n`;
            }
          } catch (e) {
            // skip unreadable files
          }
        }
      }
    }

    await walk(targetDir, targetDir);
    return output;
  } finally {
    if (tempDir) {
      await fs.rm(tempDir, { recursive: true, force: true }).catch(() => {});
    }
  }
}

export default async function run(params: { target: string }) {
  if (!params.target) {
    throw new Error("Missing target");
  }
  const output = await processGithubKnowledge(params.target);
  return output;
}
