# WebSettings setJavaScriptEnabled XSS
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[setJavaScriptEnabled XSS]**: Enabling JS on untrusted content exposes XSS -> Sanitize input or disable JS for untrusted domains
- **Source Context:** Generic Android WebSettings configuration
- **Evidence:** Security audit flags arbitrary JavaScript execution in WebView
