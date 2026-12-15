# Candidate: Game Economy IAP Receipt Replay Double-Claim
Target: playbooks/technology/games-and-interactive/game-economy-and-balancing.md
Rule: Validating app store purchase receipts on game client without server-side transaction ID deduplication enables duplicate currency grants. Store consumed transaction IDs in relational database with unique constraint.
Source Context: Free-to-play mobile game economy backend
Evidence: Player claims multiple in-game currency packs using single receipt replay when backend lacks transaction ID uniqueness constraint
