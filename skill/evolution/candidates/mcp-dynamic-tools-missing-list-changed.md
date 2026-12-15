# Candidate: MCP Dynamic Tools Missing List Changed Notification
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Dynamically registering or removing MCP tools at runtime without declaring `capabilities.tools.listChanged: true` and emitting `notifications/tools/list_changed` leaves clients with stale cached tool lists; declare the capability and emit the notification on every tool-set mutation.
Source Context: Dynamic MCP server tool registration
Evidence: MCP clients cache `tools/list` until notified via `notifications/tools/list_changed`; omitting it causes calls to newly added tools to fail or never be attempted.
