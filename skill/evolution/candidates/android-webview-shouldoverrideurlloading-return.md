# WebView shouldOverrideUrlLoading Return
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[shouldOverrideUrlLoading]**: Returning false on redirects breaks OAuth flows -> Return true if URL is handled externally by Intent
- **Source Context:** Generic Android WebView Navigation
- **Evidence:** Web-based SSO login fails to redirect back to the native app intent
