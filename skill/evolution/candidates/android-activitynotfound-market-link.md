# ActivityNotFoundException Market Link Crash
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ActivityNotFoundException Market Link Crash]**: Launching an `Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=..."))` crashes if the Google Play Store is disabled or missing (e.g., AOSP or Kindle devices) -> Wrap the intent in a try-catch for `ActivityNotFoundException` and fallback to `https://play.google.com/store/apps/details?id=...`.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** android.content.ActivityNotFoundException: No Activity found to handle Intent { act=android.intent.action.VIEW dat=market://details?id=com.example }
