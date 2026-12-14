# Candidate: Parallel Subagents Editing Shared Workspace Cause Git/File Races

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Spawning multiple writer subagents in the same working directory without isolated git worktrees or disjoint file ownership causes concurrent edits to overwrite each other and corrupt `git` index locks. Give parallel writers isolated workspaces or strict disjoint file scopes.
Source Context: Multi-agent coding orchestrator running parallel subagents
Evidence: Concurrent `edit_file` and `git` commands in one directory fail with `.git/index.lock` errors or clobbered edits.
