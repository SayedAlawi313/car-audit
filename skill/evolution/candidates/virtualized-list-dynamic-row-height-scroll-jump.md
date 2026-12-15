# Candidate: Virtualized List Fixed Height Causes Scroll Jump
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Virtualizing variable-height list items with a fixed `itemSize` estimate causes scrollbar jitter and jump-to-top glitches; measure rendered row heights dynamically or use CSS `content-visibility: auto` with `contain-intrinsic-size`.
Source Context: Long feed and activity log UI
Evidence: Mismatched estimated vs actual row heights accumulate offset errors as the user scrolls down.
