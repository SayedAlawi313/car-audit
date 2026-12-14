# WebView interceptor strict MIME mismatch
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView interceptor strict MIME mismatch]**: - **WebView interceptor strict MIME mismatch**: Returning `WebResourceResponse("text/plain", ...)` for `.js`/`.css` files in `shouldInterceptRequest()` causes Chromium to block ES6 modules with `ERR_ABORTED`; resolve MIME types dynamically via `MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
