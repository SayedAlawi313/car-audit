# WebView `ServiceWorker` Network Interception Bypass
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `ServiceWorker` Network Interception Bypass]**: Implementing `WebViewClient.shouldInterceptRequest()` without `ServiceWorkerController.setServiceWorkerClient(...)` misses PWA/Service Worker traffic -> Configure `ServiceWorkerController` to intercept and authenticate Service Worker requests.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
