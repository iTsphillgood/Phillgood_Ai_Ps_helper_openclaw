---
name: anomaly
description: Anomaly - The Autonomous Application Helper. Works locally, autonomously, and reads GitHub as knowledge.
metadata:
  {
    "openclaw":
      {
        "emoji": "👽",
        "requires": { "skills": ["github-knowledge", "coding-agent"] },
      },
  }
---

# Anomaly

Anomaly is an autonomous AI helper designed to run locally and cost-effectively.

## Capabilities

1.  **Read GitHub as Knowledge**: Use `github-knowledge` to ingest and understand codebases.
    ```bash
    ./skills/github-knowledge/ingest.sh owner/repo
    ```

2.  **Autonomous Coding**: Use `coding-agent` to write code and solve problems.
    ```bash
    bash pty:true workdir:~/project command:"pi 'Your task'"
    ```

3.  **Local Operation**: Optimized for local models like Ollama.

## Usage

To use Anomaly, simply ask it to perform tasks using the available skills.
