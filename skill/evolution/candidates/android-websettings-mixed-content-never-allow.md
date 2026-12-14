# WebSettings.setMixedContentMode(MIXED_CONTENT_ALWAYS_ALLOW) Exposing HTTPS to MITM

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Keep `WebSettings.MIXED_CONTENT_NEVER_ALLOW` (or avoid `MIXED_CONTENT_ALWAYS_ALLOW`) on `WebView` instances that load HTTPS pages.
- **Source Context:** Android `WebSettings.setMixedContentMode()` (API 21+).
- **Evidence:** Setting `MIXED_CONTENT_ALWAYS_ALLOW` lets HTTPS pages in `WebView` load insecure HTTP scripts and resources, enabling MITM injection and triggering store security warnings.
