# Accessibility Hide Descendants
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[View Accessibility]**: Setting `IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS` on interactive layouts -> Prevents screen readers from focusing child buttons or inputs; use `IMPORTANT_FOR_ACCESSIBILITY_NO` for individual views instead.
- **Source Context:** Generic Android View accessibility hierarchy audit
- **Evidence:** `IMPORTANT_FOR_ACCESSIBILITY_NO_HIDE_DESCENDANTS` recursively suppresses accessibility services for the entire view subtree.
