# HtmlCompat fromHtml Untrusted Input and ImageGetter
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[HtmlCompat fromHtml Untrusted Input and ImageGetter]**: Passing unescaped or untrusted HTML to `HtmlCompat.fromHtml()` with a custom `Html.ImageGetter` that fetches remote URLs synchronously or without sanitization can trigger network-on-main-thread crashes or render unintended content -> Sanitize untrusted HTML before `HtmlCompat.fromHtml(html, HtmlCompat.FROM_HTML_MODE_COMPACT)`, and load `ImageGetter` drawables asynchronously off the main thread.
- **Source Context:** Generic Android HtmlCompat rendering audit
- **Evidence:** `NetworkOnMainThreadException` or UI freeze when `Html.ImageGetter.getDrawable()` performs synchronous HTTP fetches during `fromHtml()`.
