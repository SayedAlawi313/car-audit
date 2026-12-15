# Candidate: Lazy-Loading Above-the-Fold Hero Image Hurts LCP
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Adding `loading="lazy"` to the above-the-fold hero image defers network fetch until layout completes and degrades Largest Contentful Paint (LCP); omit `loading="lazy"` and set `fetchpriority="high"` on the LCP image.
Source Context: Marketing and storefront landing page
Evidence: Lazy-loaded hero images miss the browser preload scanner and wait for intersection calculation before fetching.
