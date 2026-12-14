# WebView onReceivedSslError Proceed unconditionally
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[onReceivedSslError Proceed]**: Calling proceed() blindly allows MITM attacks -> Show a warning dialog and require explicit user consent, or call cancel()
- **Source Context:** Generic Android WebView Security
- **Evidence:** App passes security audit but is rejected by Google Play for SSL Error Handler vulnerability
