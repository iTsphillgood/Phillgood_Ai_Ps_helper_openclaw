---
name: github-knowledge
description: "Ingest entire GitHub repositories as knowledge. Use to read codebases, documentation, or perform analysis/anomaly detection on repositories."
metadata:
  {
    "openclaw":
      {
        "emoji": "🧠",
        "requires": { "bins": ["git"] },
      },
  }
---

# GitHub Knowledge

This skill allows you to ingest a GitHub repository and read its contents as a single markdown stream. This is useful for:
- Understanding a codebase structure and logic.
- Answering questions about specific files or functions.
- Detecting anomalies or issues in the code.
- "Reading GitHub as knowledge".

## Ingest Repository

To read a repository:

```bash
./scripts/ingest.sh <owner/repo>
```

Example:

```bash
./scripts/ingest.sh openclaw/openclaw
```

The script will:
1.  Clone the repository (shallow clone).
2.  Traverse all files (excluding binaries, `.git`, `node_modules`, etc.).
3.  Output the content in Markdown format with file headers.

You can direct the output to a file in memory if needed, or process it directly.

## Anomaly Detection

To detect anomalies, first ingest the repository, then ask the agent to analyze the output for specific patterns, errors, or inconsistencies.

Example workflow:
1.  Run ingestion: `./scripts/ingest.sh owner/repo > memory/repo_content.md`
2.  Read the content: "Analyze memory/repo_content.md for potential security vulnerabilities or code smells."
