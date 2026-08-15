name: github-knowledge
description: "Ingests and streams repository contents (GitHub, HTTPS, SSH, local) as knowledge for analysis."
version: 1.0.0
commands:
  ingest:
    run: ./scripts/ingest.sh "$1"
    description: "Ingest a repository"
