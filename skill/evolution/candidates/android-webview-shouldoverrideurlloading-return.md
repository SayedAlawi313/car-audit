# WebView shouldOverrideUrlLoading Return
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[shouldOverrideUrlLoading]**: Returning false on redirects breaks OAuth flows -> Return true if URL is handled externally by Intent
- **Source Context:** Generic Android WebView Navigation
- **Evidence:** Web-based SSO login fails to redirect back to the native app intent
