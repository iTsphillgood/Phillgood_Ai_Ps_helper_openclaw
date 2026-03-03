## 2025-01-30 - Argument Injection in Command Execution wrappers
**Vulnerability:** A variable parsed from user input (`normalized` ip string) was passed directly as the 3rd argument in an array passed to node's `execFile` abstraction `runExec`: `["whois", "--json", normalized]`. If an attacker input `--foo` it was parsed as an option flag by the downstream binary.
**Learning:** Even when avoiding `exec` in favor of `execFile` (passing arguments as an array instead of a single string), argument injection is still possible if the executed program parses later arguments as flags.
**Prevention:** Always use the `--` double-dash token to explicitly terminate flag parsing before passing variable arguments to shell executables (e.g. `["whois", "--json", "--", normalized]`).
