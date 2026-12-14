# WebView `MediaPlaybackRequiresUserGesture` Autoplay Spam
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WebView `MediaPlaybackRequiresUserGesture` Autoplay Spam]**: Setting `webSettings.mediaPlaybackRequiresUserGesture = false` on untrusted web content lets third-party pages and ads autoplay loud audio/video without user interaction -> Keep `mediaPlaybackRequiresUserGesture = true`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
