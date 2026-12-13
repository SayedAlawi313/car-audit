# WebView addJavascriptInterface Context Memory Leak
- **Target:** $target
- **Rule:** * **[WebView addJavascriptInterface Context Memory Leak]**: Using addJavascriptInterface without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android addJavascriptInterface runtime audit
- **Evidence:** Exposing Activity instances via addJavascriptInterface retains context references across configuration changes and destroys GC root cleanup.
