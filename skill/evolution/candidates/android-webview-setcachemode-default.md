# WebSettings.setCacheMode(LOAD_CACHE_ONLY) Breaking HTTP Caching

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `WebSettings.LOAD_DEFAULT` on `WebView` (and use `LOAD_CACHE_ELSE_NETWORK` only when offline) rather than hardcoding `LOAD_CACHE_ONLY` or `LOAD_NO_CACHE`.
- **Source Context:** Android `WebSettings.setCacheMode()` (API 1+).
- **Evidence:** Hardcoding `LOAD_CACHE_ONLY` blocks all network fetches, while `LOAD_NO_CACHE` disables HTTP caching entirely.
