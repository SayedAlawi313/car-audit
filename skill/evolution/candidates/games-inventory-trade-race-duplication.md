# Candidate: Game Core Loop Inventory Trade Race Condition
Target: playbooks/technology/games-and-interactive/core-loops-and-progression.md
Rule: Exchanging items between player inventories across concurrent network threads without database-level atomic row locking enables item duplication exploits. Wrap item transfer logic in isolated database transaction locks.
Source Context: Multiplayer RPG inventory trading server
Evidence: Players duplicate high-tier gear items by executing simultaneous trade requests across concurrent client connections
