# Candidate: Git Submodule Detached HEAD Drops Unpushed Commits

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Editing files inside a Git submodule without checking out a branch commits to a detached `HEAD`, which `git submodule update` silently orphans. Always check out a named branch inside the submodule before committing and push the submodule before the superproject.
Source Context: Monorepo or SDK repository using Git submodules
Evidence: Running `git submodule update` in the superproject resets the submodule pointer, stranding local detached-HEAD commits.
