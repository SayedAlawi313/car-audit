# Candidate: Motion Animations Ignore prefers-reduced-motion
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Running continuous parallax, auto-playing carousels, or large zoom transitions without respecting `prefers-reduced-motion: reduce` triggers vestibular discomfort; wrap motion-heavy keyframes in `@media (prefers-reduced-motion: no-preference)`.
Source Context: Design system motion tokens and transitions
Evidence: Users with vestibular disorders rely on OS-level reduced-motion preferences to disable distracting animations.
