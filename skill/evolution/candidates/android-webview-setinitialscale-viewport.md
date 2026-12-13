# WebView.setInitialScale() Overridden by Viewport Meta Tags

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Configure the HTML `<meta name="viewport">` tag or disable `loadWithOverviewMode` rather than relying on `webView.setInitialScale()` when exact scaling is required.
- **Source Context:** Android `WebView.setInitialScale()` (all Android API levels).
- **Evidence:** Calling `setInitialScale(scale)` when `useWideViewPort = true` and `loadWithOverviewMode = true` is overridden by `<meta name="viewport">` tags.
