# Candidate: Unsized Image Elements Cause Cumulative Layout Shift
Target: playbooks/technology/software/frontend/performance-and-rendering.md
Rule: Rendering `<img>` elements without explicit `width` and `height` attributes or CSS `aspect-ratio` causes Cumulative Layout Shift (CLS) when images decode; always reserve intrinsic dimensions in HTML or CSS.
Source Context: Responsive media grid and product cards
Evidence: Browsers cannot reserve vertical space before image headers arrive unless width and height attributes are provided.
