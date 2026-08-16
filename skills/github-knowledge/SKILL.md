---
name: github-knowledge
description: "Ingests knowledge from GitHub repositories into local knowledge base. The target repository can be local path or remote Git repository. Use when: (1) reading repo as knowledge source, (2) providing context to the agent."
---

# GitHub Knowledge Skill

Reads files from GitHub repositories and outputs them as a continuous text stream for knowledge ingestion.

## Requirements
* git

## Setup
Local repositories require no setup. Remote repositories require git configured appropriately (e.g. `gh auth login` for private repositories).
