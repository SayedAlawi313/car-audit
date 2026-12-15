# Candidate: Multiplayer Netcode Unordered UDP Sequence Desync
Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: Processing out-of-order UDP state snapshot packets without sequence number validation causes player character position teleporting. Ignore late UDP packets whose sequence numbers precede last applied server tick.
Source Context: Real-time multiplayer action game netcode
Evidence: Player character snaps backwards in world space when out-of-order UDP state packet arrives after newer snapshot
