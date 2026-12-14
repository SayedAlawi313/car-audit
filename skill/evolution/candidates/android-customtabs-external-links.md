# Custom Tabs External Links
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Web Content]**: Opening external authentication or deep links inside a basic WebView -> Breaks user session sharing and degrades security; use CustomTabsIntent for all third-party web content.
- **Source Context:** Generic Android WebView and intent security audit
- **Evidence:** Chrome Custom Tabs provide isolated, secure browsing contexts that standard WebViews lack.
