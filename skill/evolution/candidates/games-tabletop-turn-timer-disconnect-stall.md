# Candidate: Tabletop Game Turn Timer Disconnect Stall
Target: playbooks/technology/games-and-interactive/tabletop-rules-and-boardgames.md
Rule: Advancing turn-based boardgame state machines without active player heartbeat checks stalls match progression indefinitely when active player disconnects. Implement a turn timer countdown with automatic player turn pass routines.
Source Context: Asynchronous digital tabletop boardgame engine
Evidence: Game session freezes permanently on disconnected player turn when turn timer fallback is unhandled
