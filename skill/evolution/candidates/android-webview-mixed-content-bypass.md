# WebView Mixed Content Policy Bypass
- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[WebView Mixed Content Policy Bypass]**: Setting WebSettings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW) prevents HTTP subresources on HTTPS pages from loading. However, if a custom WebViewClient.shouldInterceptRequest() manually fetches resources and returns WebResourceResponse without enforcing HTTPS, the OS-level mixed content protection is bypassed -> Enforce HTTPS checks within shouldInterceptRequest before making manual network calls, regardless of WebSettings.
- **Source Context:** Generic Android WebView security audit
- **Evidence:** Network traffic analysis shows plaintext HTTP requests originating from shouldInterceptRequest while MIXED_CONTENT_NEVER_ALLOW is explicitly set.
