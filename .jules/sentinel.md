## 2025-03-08 - Added hardcoded-secret scanner rule
**Vulnerability:** The skill-scanner did not have a rule to flag common hardcoded secrets or API keys in plugin/skill source code.
**Learning:** Plugins and skills are run in the agent's sandbox or environment, and hardcoded credentials pose a credential exposure risk if those scripts are ever leaked or shared.
**Prevention:** Added a regex-based `hardcoded-secret` rule to `src/security/skill-scanner.ts` that detects typical secret assignments (e.g. `apiKey = "sk_live_..."`).
