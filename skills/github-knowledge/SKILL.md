# GitHub Knowledge

Ingest GitHub repositories (local paths or remote Git URLs) as contextual knowledge.

## Metadata

- Name: github-knowledge
- Description: Ingests a local directory or remote Git repository as plain text. Filters out binary files and hidden Git directories. Uses ~~~~ as file delimiters.
- Required Binaries: git, grep, find

## Usage

Provide the skill with a local path or a remote repository URL (http/https/git).

```
<skill name="github-knowledge">
  <arg name="target">https://github.com/openclaw/openclaw.git</arg>
</skill>
```
