# WebSettings.allowContentAccess Defaulting to true Exposing Content Providers

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Set `webSettings.allowContentAccess = false` on `WebView` instances unless loading content-provider URIs is explicitly required.
- **Source Context:** Android `WebSettings.setAllowContentAccess()` (API 11+).
- **Evidence:** `WebSettings.allowContentAccess` defaults to `true`, allowing WebView pages to load content-provider URIs from `ContentProvider`s.
