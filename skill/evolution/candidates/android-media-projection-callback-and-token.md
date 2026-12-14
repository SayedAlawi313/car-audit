# MediaProjection Callback Registration and Single-Use Token
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[MediaProjection Callback Registration and Single-Use Token]**: Calling `MediaProjection.createVirtualDisplay()` on Android 14+ (API 34) without first registering a `MediaProjection.Callback`, or reusing a `MediaProjection` token after `stop()` or across multiple `createVirtualDisplay()` calls, throws `IllegalStateException` or `SecurityException` -> Register `MediaProjection.Callback` via `registerCallback()` before `createVirtualDisplay()`, handle `onStop()` to tear down virtual displays, and request a fresh consent intent per capture session.
- **Source Context:** Generic Android MediaProjection screen capture runtime audit
- **Evidence:** `IllegalStateException: Must register a callback before starting capture` on API 34+ when `createVirtualDisplay()` is invoked before `registerCallback()`.
