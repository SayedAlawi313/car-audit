# WebView.setWebContentsDebuggingEnabled(true) Left Enabled in Release Builds

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Gate `WebView.setWebContentsDebuggingEnabled(true)` behind `applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0` so it is never enabled in release builds.
- **Source Context:** Android `WebView.setWebContentsDebuggingEnabled()` (API 19+).
- **Evidence:** Leaving `setWebContentsDebuggingEnabled(true)` enabled in release builds allows anyone with ADB or Chrome DevTools to inspect DOM, cookies, and execute arbitrary JavaScript in production.
