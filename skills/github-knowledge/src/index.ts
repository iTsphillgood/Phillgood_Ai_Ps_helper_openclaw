import * as fs from "fs";
import * as path from "path";

export async function convertToMarkdown(targetPath: string): Promise<string> {
  let markdown = `# Knowledge Base for ${targetPath}\n\n`;

  async function processDirectory(dirPath: string, relativePath: string = "") {
    const entries = await fs.promises.readdir(dirPath, { withFileTypes: true });

    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name);
      const relPath = path.join(relativePath, entry.name);

      // Skip node_modules, .git, and common binary extensions
      if (
        entry.name === "node_modules" ||
        entry.name === ".git" ||
        entry.name.match(/\.(jpg|jpeg|png|gif|ico|pdf|zip|tar|gz)$/i)
      ) {
        continue;
      }

      if (entry.isDirectory()) {
        await processDirectory(fullPath, relPath);
      } else if (entry.isFile()) {
        try {
          const content = await fs.promises.readFile(fullPath, "utf-8");
          markdown += `## File: ${relPath}\n\n\`\`\`\n${content}\n\`\`\`\n\n`;
        } catch (e) {
          // Ignore binary files or files we can't read
          console.log(`Skipping file (unreadable or binary): ${relPath}`);
        }
      }
    }
  }

  try {
    const stats = await fs.promises.stat(targetPath);
    if (stats.isDirectory()) {
      await processDirectory(targetPath);
    } else if (stats.isFile()) {
      const content = await fs.promises.readFile(targetPath, "utf-8");
      markdown += `## File: ${path.basename(targetPath)}\n\n\`\`\`\n${content}\n\`\`\`\n\n`;
    }
  } catch (e) {
    throw new Error(`Invalid path: ${targetPath}`);
  }

  return markdown;
}
