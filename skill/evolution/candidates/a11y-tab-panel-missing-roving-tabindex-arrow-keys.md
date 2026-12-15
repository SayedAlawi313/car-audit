# Candidate: Custom Tablist Missing Roving Tabindex and Arrow Keys
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Implementing custom tablists where every tab is in the `Tab` order instead of using roving `tabIndex` and Left/Right arrow keys violates WAI-ARIA Authoring Practices; use roving `tabIndex` (`0` on active, `-1` on inactive) and arrow-key navigation.
Source Context: Design system tabs component
Evidence: Keyboard users expect `Tab` to move into and out of a tablist in one step, using arrows to switch tabs.
