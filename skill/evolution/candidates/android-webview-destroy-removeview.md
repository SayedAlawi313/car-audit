# WebView destroy removeView
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[WebView Destroy]**: Calling destroy() while attached crashes -> Call parent.removeView(webView) before webView.destroy()
- **Source Context:** Generic Android WebView cleanup
- **Evidence:** java.lang.IllegalArgumentException: Error: WebView.destroy() called while still attached!
