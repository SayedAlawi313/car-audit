# AccessibilityManager.isEnabled() Used Instead of isTouchExplorationEnabled()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Check `AccessibilityManager.isTouchExplorationEnabled()` rather than `isEnabled()` before altering touch, gesture, or screen-reader-specific UI behavior.
- **Source Context:** Android `AccessibilityManager` (API 14+).
- **Evidence:** `AccessibilityManager.isEnabled()` returns `true` for any active accessibility service (including password managers and automation tools), not just screen readers, causing unintended UI changes for non-screen-reader users.
