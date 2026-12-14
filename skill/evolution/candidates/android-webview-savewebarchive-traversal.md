# WebView saveWebArchive Path Traversal
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView saveWebArchive Path Traversal]**: Passing unsanitized page titles or user input as `basename` to `webView.saveWebArchive()` enables path traversal; generate a UUID `.mht` filename resolved strictly inside `context.filesDir`.
- **Source Context:** Generic Android WebView archive storage security (PR #95)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
