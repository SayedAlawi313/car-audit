# Candidate: Executing LLM-Generated Code via Host eval() or exec()

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Running LLM-generated Python or JavaScript directly inside the host application process via `eval()` or `exec()` allows prompt-injected code to read host memory, secrets, and files. Execute untrusted generated code inside an ephemeral, network-isolated container or WebAssembly sandbox.
Source Context: AI data-analysis or code-interpreter feature
Evidence: Generated snippets importing `os` or `fs` access host environment variables when executed in-process.
