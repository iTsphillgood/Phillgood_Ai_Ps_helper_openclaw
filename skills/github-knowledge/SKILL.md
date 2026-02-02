---
name: github-knowledge
description: "Understand GitHub repositories by cloning and exploring them. Use this for 'read this repo', 'how does this project work', 'explain this codebase'."
---

# GitHub Knowledge

Use this skill to deeply understand a GitHub repository by cloning it and exploring its content.
This allows you to answer questions about the codebase structure, logic, and implementation details.

## Workflow

When asked to "read", "understand", or "explain" a GitHub repository:

1.  **Clone the Repository**:
    Create a temporary directory and clone the repository there.
    ```bash
    workspace=$(mktemp -d)
    git clone https://github.com/owner/repo "$workspace/repo"
    cd "$workspace/repo"
    ```

2.  **Explore Structure**:
    List files to understand the project layout, excluding common noise (node_modules, .git, etc.).
    ```bash
    find . -maxdepth 2 -not -path '*/.*'
    ```

3.  **Read Key Documentation**:
    Read `README.md`, `CONTRIBUTING.md`, or other high-level docs.
    ```bash
    cat README.md
    ```

4.  **Deep Dive**:
    Based on the user's question or the project structure, identify and read relevant source files.
    Use `grep` to find specific keywords if needed.

    ```bash
    grep -r "search_term" .
    ```

5.  **Answer & Cleanup**:
    Provide the answer to the user.
    After you are done, clean up the temporary directory.
    ```bash
    rm -rf "$workspace"
    ```

## Tips

-   Do not list all files if the repo is huge. Start with the root and top-level directories.
-   Read file contents selectively.
-   If you need to analyze dependencies, check `package.json`, `requirements.txt`, `Cargo.toml`, etc.
