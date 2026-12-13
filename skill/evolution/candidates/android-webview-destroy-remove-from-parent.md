# WebView.destroy() Called Before Removing WebView From Parent ViewGroup

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Remove `WebView` from its parent `ViewGroup` (`(webView.parent as? ViewGroup)?.removeView(webView)`) before calling `webView.destroy()`.
- **Source Context:** Android `WebView.destroy()` (all Android API levels).
- **Evidence:** Calling `webView.destroy()` while the `WebView` is still attached to its parent `ViewGroup` can crash during teardown draw passes.
