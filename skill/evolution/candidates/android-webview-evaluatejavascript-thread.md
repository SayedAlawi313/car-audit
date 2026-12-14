# WebView evaluateJavascript UI Thread
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[evaluateJavascript Threading]**: Calling evaluateJavascript from background thread crashes -> Dispatch to UI thread
- **Source Context:** Generic Android WebView JS evaluation
- **Evidence:** java.lang.RuntimeException: A WebView method was called on thread 'DefaultDispatcher-worker-1'
