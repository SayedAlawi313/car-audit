# WebView Losing History and Scroll Position Without saveState() and restoreState()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Call `webView.saveState(outState)` in `onSaveInstanceState()` and `webView.restoreState(savedInstanceState)` when recreating a `WebView` across configuration changes.
- **Source Context:** Android `WebView.saveState()` and `restoreState()` (all Android API levels).
- **Evidence:** Recreating a `WebView` on configuration change without `saveState()` and `restoreState()` loses navigation history and scroll position.
