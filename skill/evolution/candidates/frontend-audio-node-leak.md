# Candidate: Audio Node Memory Leak
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Call `disconnect()` on AudioNodes (like OscillatorNode) as soon as they finish playing to ensure they are marked for garbage collection.
Source Context: Sound effect playback engine
Evidence: The browser tab crashed after playing 5,000 laser sound effects because detached audio nodes piled up in memory.
