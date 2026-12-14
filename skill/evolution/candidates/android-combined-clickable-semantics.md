# Compose CombinedClickable Accessibility Semantics
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Compose CombinedClickable Accessibility Semantics]**: Using Jetpack Compose's Modifier.combinedClickable to handle onLongClick without defining onLongClickLabel causes accessibility services (like TalkBack) to omit instructions for the long-click action, reducing discoverability -> Always pass a descriptive string to onLongClickLabel to ensure screen readers announce "Double tap and hold to [Label]".
- **Source Context:** Generic Android Jetpack Compose accessibility audit
- **Evidence:** AccessibilityScanner reports missing interaction labels on custom composables utilizing Modifier.combinedClickable(onLongClick = { ... }).
