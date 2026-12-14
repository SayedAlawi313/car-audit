# ActivityNotFoundException Market Link Crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ActivityNotFoundException Market Link Crash]**: Launching an Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=...")) crashes if the Google Play Store is disabled or missing (e.g., AOSP or Kindle devices) -> Wrap the intent in a try-catch for ActivityNotFoundException and fallback to an HTTPS store web URL.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
