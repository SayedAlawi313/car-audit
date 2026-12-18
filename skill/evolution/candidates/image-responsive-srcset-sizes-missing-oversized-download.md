# Candidate: Missing srcset and sizes Downloads Oversized Images
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Serving a single 2000px desktop image without `srcset` and `sizes` forces mobile devices on 3G or 4G to download megabytes of wasted pixels; provide responsive `srcset` widths and accurate `sizes` hints.
Source Context: Responsive product gallery and hero media
Evidence: Mobile viewports waste bandwidth and delay LCP when forced to decode full-resolution desktop assets.
