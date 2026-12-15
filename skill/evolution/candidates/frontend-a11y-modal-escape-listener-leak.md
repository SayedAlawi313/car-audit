# Candidate: Web Modal Keyboard Escape Listener Event Leak
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Binding keydown Escape listeners to document window without unbinding on modal unmount leaves orphaned event handlers active. Remove window keydown listeners inside component teardown or useEffect cleanup.
Source Context: Web application design system modal component
Evidence: Pressing Escape key closes newly opened background overlays due to lingering keydown listener from unmounted modal
