# WebView.setBuiltInZoomControls(true) Without setDisplayZoomControls(false)

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Call `webSettings.setDisplayZoomControls(false)` whenever enabling `webSettings.setBuiltInZoomControls(true)` on `WebView`.
- **Source Context:** Android `WebSettings.setDisplayZoomControls()` (API 11+).
- **Evidence:** Enabling `setBuiltInZoomControls(true)` without `setDisplayZoomControls(false)` shows legacy zoom overlay buttons that can throw `WindowLeaked` if the `Activity` or `WebView` is destroyed while the overlay is fading out.
