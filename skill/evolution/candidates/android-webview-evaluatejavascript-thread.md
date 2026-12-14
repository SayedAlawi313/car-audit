# WebView evaluateJavascript UI Thread
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[evaluateJavascript Threading]**: Calling evaluateJavascript from background thread crashes -> Dispatch to UI thread
- **Source Context:** Generic Android WebView JS evaluation
- **Evidence:** java.lang.RuntimeException: A WebView method was called on thread 'DefaultDispatcher-worker-1'
