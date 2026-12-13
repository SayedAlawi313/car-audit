# WebSettings.setUseWideViewPort(true) Without setLoadWithOverviewMode(true)

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pair `webSettings.useWideViewPort = true` with `webSettings.loadWithOverviewMode = true` when rendering desktop-width pages in `WebView`.
- **Source Context:** Android `WebSettings.setLoadWithOverviewMode()` (API 7+).
- **Evidence:** Enabling `useWideViewPort = true` without `loadWithOverviewMode = true` renders desktop pages zoomed in at 100% rather than scaling them to fit the `WebView` viewport width.
