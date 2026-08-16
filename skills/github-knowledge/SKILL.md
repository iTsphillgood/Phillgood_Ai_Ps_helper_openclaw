---
name: github-knowledge
description: Reads GitHub repositories as knowledge using repomix
install: npm
dependencies: repomix@1.13.1
---

# GitHub Knowledge Skill

Uses `npx --yes repomix@1.13.1` to convert remote Git repositories into a single unified Markdown file.

```javascript
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';

const execFileAsync = promisify(execFile);

export async function readGithubRepo(repoUrl) {
    // Validate repository URL to prevent injection or invalid requests
    if (!repoUrl.startsWith('https://github.com/')) {
        throw new Error('Invalid GitHub repository URL.');
    }

    // Create a temporary safe workspace
    const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'github-knowledge-'));

    try {
        const result = await execFileAsync('npx', [
            '--yes',
            'repomix@1.13.1',
            '--remote',
            repoUrl,
            '--out',
            'knowledge.md'
        ], { cwd: tempDir });

        const content = await fs.readFile(`${tempDir}/knowledge.md`, 'utf8');
        return content;
    } finally {
        // Clean up
        await fs.rm(tempDir, { recursive: true, force: true });
    }
}
```
