# WebView postWebMessage Target Origin Wildcard Vulnerability
- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[WebView postWebMessage Target Origin Wildcard Vulnerability]**: Passing a wildcard * target origin to WebViewCompat.postWebMessage() when posting sensitive authorization tokens to embedded WebViews -> Explicitly specify exact target origin URI objects (Uri.parse(trustedOriginUriString)) to prevent token leakage to malicious third-party frames.
- **Source Context:** Generic Android WebView web message security audit
- **Evidence:** Posting WebMessage objects with wildcard target origins exposes secret payloads to unverified iframe origins embedded inside host WebViews.
