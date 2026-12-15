# Candidate: Custom Web Font Cumulative Layout Shift
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Loading external web fonts without font-display swap causes Flash of Invisible Text and high Cumulative Layout Shift scores. Include font-display swap in font face rules and pre-render fallback font metrics.
Source Context: Web application typography styles
Evidence: Lighthouse CLS score degrades by 0.25 when custom web fonts finish downloading and trigger layout reflow
