# WebView Safe Browsing Initialization Delay
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[WebView Safe Browsing Initialization Delay]**: Loading URLs immediately in WebView before WebViewFactory Safe Browsing initialization completes causes uninitialized threat blocking. -> Call WebViewCompat.startSafeBrowsing during Application onCreate or verify initialization callback.
- **Source Context:** WebView safe browsing security
- **Evidence:** Runtime exception and validation trace for android-webview-safe-browsing
