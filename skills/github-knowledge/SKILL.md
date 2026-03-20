---
name: github-knowledge
description: "Ingests and reads a github repository or local folder structure to gain context and knowledge of the project. This allows querying the repository content natively. Supports local absolute/relative paths and remote git repos. Emits content using ~~~~ delimiters."
---

# Github Knowledge Skill

This skill allows the agent to ingest a codebase (either a local directory path or a remote git URL) and streams its text contents back, omitting binaries. This provides a fast local alternative to expensive embedding or RAG tools.

### Example usage

<tool_call>
{"id": "ingest_repo", "name": "bash", "arguments": {"command": "skills/github-knowledge/ingest.sh https://github.com/openclaw/openclaw"}}
</tool_call>
