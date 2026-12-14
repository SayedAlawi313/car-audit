# WebView Back Navigation Trapping Users Without canGoBack() Check

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Check `webView.canGoBack()` before calling `webView.goBack()` inside `OnBackPressedCallback`, and disable the callback (or delegate to the `Activity` or `NavController`) when `canGoBack()` is `false`.
- **Source Context:** Android `WebView.canGoBack()` with `OnBackPressedCallback` (all Android API levels).
- **Evidence:** Calling `webView.goBack()` unconditionally when `canGoBack()` is `false` is a no-op that traps users on the WebView screen.
