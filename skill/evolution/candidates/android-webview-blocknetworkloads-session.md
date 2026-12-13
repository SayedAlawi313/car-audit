# WebSettings.setBlockNetworkLoads(true) Blocking All WebView Resources

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Ensure `webSettings.blockNetworkLoads = false` and `loadsImagesAutomatically = true` are restored when a `WebView` transitions from offline-only mode to loading live web content.
- **Source Context:** Android `WebSettings.setBlockNetworkLoads()` (API 8+).
- **Evidence:** Calling `setBlockNetworkLoads(true)` or `setLoadsImagesAutomatically(false)` blocks all network or image loads across the `WebView` session unless explicitly re-enabled.
