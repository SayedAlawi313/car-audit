# ViewCompat setAccessibilityDelegate Overwrites Existing Delegate
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewCompat setAccessibilityDelegate Overwrites Existing Delegate]**: Calling `ViewCompat.setAccessibilityDelegate()` on a Material or AppCompat widget (such as `TextInputLayout` or `CheckBox`) without delegating to `super` or wrapping the existing delegate strips built-in TalkBack role/state announcements -> Extend `AccessibilityDelegateCompat`, preserve `super.onInitializeAccessibilityNodeInfo(host, info)`, and avoid replacing framework delegates on compound widgets.
- **Source Context:** Generic Android TalkBack AccessibilityDelegateCompat audit
- **Evidence:** Custom `AccessibilityDelegateCompat` that omits `super.onInitializeAccessibilityNodeInfo()` causes TalkBack to stop announcing checked state or error text.
