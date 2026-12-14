# WebView off-screen rendering CPU drain
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView off-screen rendering CPU drain]**: - **WebView off-screen rendering CPU drain**: Leaving an active `WebView` at `View.GONE` or detached keeps 60fps rendering and JS loops running invisibly; call `webView.onPause()` when hidden/detached and `webView.onResume()` when visible.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
