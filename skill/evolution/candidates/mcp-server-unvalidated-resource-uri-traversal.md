# Candidate: MCP Resource Handler Allows Arbitrary File Read via URI Traversal

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Implementing an MCP `resources/read` handler that maps `file://` or custom URIs directly to filesystem reads without canonicalizing paths allows `../` traversal outside the intended workspace. Resolve real paths and enforce a strict root-directory prefix check.
Source Context: Custom MCP server exposing local files as resources
Evidence: A crafted resource URI containing `..%2F..%2F` reads host files outside the configured project root.
