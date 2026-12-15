# Candidate: Mobile 100vh Clips Bottom CTA Behind Address Bar
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Using `height: 100vh` for full-screen mobile layouts extends behind the mobile browser address bar and clips bottom CTAs; use `100dvh` (with `100vh` fallback) so the viewport adapts dynamically.
Source Context: Mobile web full-height modal or onboarding screen
Evidence: Mobile Safari and Chrome compute `100vh` using the collapsed toolbar height, hiding fixed bottom buttons.
