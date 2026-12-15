# Candidate: Missing font-display: swap Causes Blank FOIT Text
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Loading custom web fonts without `font-display: swap` or `optional` hides all text (FOIT) on slow networks until the font file downloads; declare `font-display: swap` in `@font-face` and match fallback metric overrides.
Source Context: Web typography and critical rendering path
Evidence: Default `font-display: auto` blocks text painting for up to 3 seconds on slow 3G connections.
