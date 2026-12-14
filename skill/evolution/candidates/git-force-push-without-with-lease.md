# Candidate: Git Force Push Overwrites Teammate Commits Without --force-with-lease

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Running `git push --force` after rebasing a shared feature branch silently overwrites commits pushed by teammates since your last fetch. Always use `git push --force-with-lease` so Git aborts if the remote ref moved.
Source Context: Collaborative feature branch rebase workflow
Evidence: Blind `--force` pushes erase collaborator commits from the remote branch history without warning.
