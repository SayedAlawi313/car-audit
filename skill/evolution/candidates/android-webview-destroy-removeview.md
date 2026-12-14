# WebView destroy removeView
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[WebView Destroy]**: Calling destroy() while attached crashes -> Call parent.removeView(webView) before webView.destroy()
- **Source Context:** Generic Android WebView cleanup
- **Evidence:** java.lang.IllegalArgumentException: Error: WebView.destroy() called while still attached!
