# WebView.loadData() Failing on Unencoded Characters Instead of loadDataWithBaseURL()

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Use `webView.loadDataWithBaseURL()` instead of `webView.loadData()` when loading inline HTML strings that may contain `#`, `%`, or relative resources.
- **Source Context:** Android `WebView.loadData()` and `loadDataWithBaseURL()` (all Android API levels).
- **Evidence:** `WebView.loadData()` treats `#` and `%` as URL-encoded or fragment delimiters and cannot resolve relative paths, causing rendering failures on inline HTML.
