# WebView Client Certificate Interception
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView Client Certificate Interception]**: Auto-proceeding in `WebViewClient.onReceivedClientCertRequest()` without validating `request.getHost()` and `request.getPort()` against an allowlist can leak client TLS certificates to untrusted origins -> Prompt the user or restrict `request.proceed()` to explicitly allowlisted internal hosts and ports.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
