# WebView addJavascriptInterface Remote Code Execution
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[WebView addJavascriptInterface RCE Risk]**: Exposing Java objects via addJavascriptInterface on API < 17 or without @JavascriptInterface annotation allows malicious web content to execute arbitrary Java reflection. -> Target API 17+ exclusively and annotate all exposed methods with @JavascriptInterface.
- **Source Context:** WebView JavaScript interface security
- **Evidence:** Runtime exception and validation trace for android-webview-add-javascript-interface-security
