# Candidate: CSS 100vh Clips Bottom Controls Under Mobile Address Bar

Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Setting `height: 100vh` on a full-screen mobile container sizes it to the maximum viewport height, causing bottom buttons or modals to clip behind the browser's dynamic toolbar. Use `100dvh` with a `100vh` fallback.
Source Context: Mobile web app full-screen modal or sticky footer layout
Evidence: On mobile Safari and Chrome, `100vh` extends below the visible fold when the URL bar is expanded, hiding primary CTA buttons.
