# WebSettings.setTextZoom() Ignoring System Accessibility Font Scaling

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Do not hardcode `webSettings.textZoom = 100` on `WebView`; respect the system accessibility font scale (`Configuration.fontScale`) or scale `textZoom` proportionally.
- **Source Context:** Android `WebSettings.setTextZoom()` (API 14+).
- **Evidence:** Hardcoding `textZoom = 100` overrides the user's system accessibility font-size preference, degrading readability for low-vision users.
