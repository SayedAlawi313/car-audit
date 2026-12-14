# KeyguardManager requestDismissKeyguard Without Activity
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[KeyguardManager requestDismissKeyguard Without Activity]**: Calling `KeyguardManager.requestDismissKeyguard(activity, callback)` (API 26+) when the `Activity` is not currently visible or is finishing silently fails or invokes `onDismissError()`, and using deprecated `KeyguardLock` fails on modern Android -> Call `requestDismissKeyguard()` only from a resumed `Activity` and handle `onDismissCancelled()`/`onDismissError()` gracefully.
- **Source Context:** Generic Android KeyguardManager lock-screen dismissal audit
- **Evidence:** `KeyguardDismissCallback.onDismissError()` invoked when `requestDismissKeyguard()` is called from a non-foreground `Activity`.
