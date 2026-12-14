# WebView.onPause() and pauseTimers() Omitted in Activity Lifecycle

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Call `webView.onPause()` and `webView.pauseTimers()` in `Activity.onPause()`, and pair them with `onResume()` and `resumeTimers()` in `onResume()`.
- **Source Context:** Android `WebView` lifecycle management (`onPause()` API 11+, `pauseTimers()` all API levels).
- **Evidence:** Omitting `onPause()` and `pauseTimers()` leaves WebView JavaScript timers, animations, and audio running in the background when the `Activity` is paused.
