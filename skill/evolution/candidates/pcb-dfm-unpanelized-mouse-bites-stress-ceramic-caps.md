# Candidate: Ceramic MLCC Capacitors Near V-Score Edges Crack During Depaneling

Target: playbooks/technology/hardware-and-robotics/bom-and-dfm-manufacturing.md
Rule: Placing multi-layer ceramic capacitors (MLCCs) within 2-3 mm of V-score or mouse-bite breakaway tabs subjects them to board-flex cracking during depaneling, causing delayed short circuits. Keep MLCCs at least 3 mm from breakaway edges and orient them parallel to the score line.
Source Context: Panelized PCB layout for automated depaneling
Evidence: Boards pass initial ICT but fail burn-in with shorted power rails from micro-cracked MLCCs near V-scores.
