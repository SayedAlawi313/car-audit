# Candidate: Anti-Cheat Memory Scanner Signature False Positive
Target: playbooks/technology/games-and-interactive/anti-cheat-and-game-security.md
Rule: Scanning game client process memory for plain string signatures without memory protection page checks flags legitimate background tools as cheats. Restrict memory scanner to executable memory regions and verify digital signatures.
Source Context: Client-side game anti-cheat integrity checker
Evidence: Legitimate player software triggers anti-cheat ban when non-cheat process memory contains string match
