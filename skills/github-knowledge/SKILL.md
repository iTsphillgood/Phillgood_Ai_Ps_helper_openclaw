---
name: github-knowledge
description: Read local or remote github repository content to assist with answering questions.
tools:
  - name: github_ingest
    description: Stream local or remote repository files to context.
    command: ./ingest.sh {{target}}
    parameters:
      type: object
      properties:
        target:
          type: string
          description: "The target to ingest. This can be a local directory path (e.g. '.') or a remote git repository URL (e.g. 'https://github.com/openclaw/openclaw.git')."
      required:
        - target
---
