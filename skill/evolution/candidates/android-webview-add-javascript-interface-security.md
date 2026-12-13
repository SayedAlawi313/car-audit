# WebView addJavascriptInterface Remote Code Execution
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[WebView addJavascriptInterface RCE Risk]**: Exposing Java objects via addJavascriptInterface on API < 17 or without @JavascriptInterface annotation allows malicious web content to execute arbitrary Java reflection. -> Target API 17+ exclusively and annotate all exposed methods with @JavascriptInterface.
- **Source Context:** WebView JavaScript interface security
- **Evidence:** Runtime exception and validation trace for android-webview-add-javascript-interface-security
