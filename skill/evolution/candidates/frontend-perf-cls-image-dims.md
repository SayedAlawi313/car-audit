# Candidate: CLS from Unsized Images
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Always specify explicit width and height attributes on <img> tags to reserve layout space and prevent Cumulative Layout Shift.
Source Context: Landing page hero image
Evidence: Lighthouse score dropped due to content jumping when a large image loaded.
