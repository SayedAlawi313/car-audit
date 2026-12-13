# WebView Renderer Process Crash Terminating Host App Without onRenderProcessGone

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Renderer Process Crash Terminating Host App Without onRenderProcessGone]**: Failing to override `WebViewClient.onRenderProcessGone()` (API 26+) causes any WebView renderer crash or system OOM kill to terminate the entire host app, while reusing the crashed `WebView` instance afterward fails -> Override `onRenderProcessGone()`, remove and call `view.destroy()` on the dead `WebView`, recreate a fresh `WebView` (or defer until `onResume` if backgrounded), and return `true`.
- **Source Context:** Generic Android WebViewClient onRenderProcessGone runtime audit
- **Evidence:** Unhandled `WebViewClient.onRenderProcessGone()` causes WebView renderer crashes or OOM kills to terminate the host app process
