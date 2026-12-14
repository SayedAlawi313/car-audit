# WebView addJavascriptInterface Unsafe Domains
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[addJavascriptInterface Leak]**: Interface injected into untrusted domains exposes Java methods -> Only add JavascriptInterface to trusted, controlled origins
- **Source Context:** Generic Android WebView JS Interop
- **Evidence:** Arbitrary website loaded in WebView executes native Android code via injected interface
