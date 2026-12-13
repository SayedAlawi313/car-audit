# WebSettings.setMediaPlaybackRequiresUserGesture(false) Enabling Autoplay

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Keep `webSettings.mediaPlaybackRequiresUserGesture = true` (the default) on `WebView` unless unprompted media autoplay is explicitly required.
- **Source Context:** Android `WebSettings.setMediaPlaybackRequiresUserGesture()` (API 17+).
- **Evidence:** Setting `mediaPlaybackRequiresUserGesture = false` allows web pages in `WebView` to auto-play audio or video without user interaction, draining battery and playing unexpected media.
