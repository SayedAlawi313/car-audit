# Candidate: TTRPG LiveOps Campaign Progress Invalidation
Target: playbooks/technology/games-and-interactive/ttrpg-campaigns-and-liveops.md
Rule: Updating seasonal liveops campaign event rewards without backward-compatible save state migration resets ongoing player quest progress. Version campaign progress schemas and write non-destructive state migrators.
Source Context: LiveOps TTRPG campaign event manager
Evidence: Player active quest milestone progress resets to zero after LiveOps seasonal content update deploys
