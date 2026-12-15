# Candidate: Git Submodule Detached HEAD State Corruption in Automated Release Workflows

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Running CI/CD checkout steps without recursive submodule initialization leaves submodules in detached HEAD states causing build script failures -> Execute `git submodule update --init --recursive` in release pipelines.
Source Context: Repository source management and pipeline distribution audit
Evidence: Release build failure missing submodule source files during compilation.
