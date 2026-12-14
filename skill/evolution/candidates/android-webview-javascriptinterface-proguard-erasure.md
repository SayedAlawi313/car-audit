# WebView `@JavascriptInterface` ProGuard erasure
- **Target:** `skill/playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[WebView `@JavascriptInterface` ProGuard erasure]**: - **WebView `@JavascriptInterface` ProGuard erasure**: R8 strips or obfuscates `@JavascriptInterface` methods in release builds if not referenced by Kotlin/Java callers, breaking JS bridges; add `-keepclassmembers class * { @android.webkit.JavascriptInterface <methods>; }` to `proguard-rules.pro`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
