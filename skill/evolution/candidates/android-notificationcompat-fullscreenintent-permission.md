# NotificationCompat.Builder.setFullScreenIntent() Missing USE_FULL_SCREEN_INTENT

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Declare `android.permission.USE_FULL_SCREEN_INTENT` in `AndroidManifest.xml` (API 29+) and check `NotificationManager.canUseFullScreenIntent()` on API 34+ before relying on `setFullScreenIntent()` in non-call or non-alarm apps.
- **Source Context:** Android `NotificationManager.canUseFullScreenIntent()` (API 29+ permission, API 34+ runtime check).
- **Evidence:** Calling `setFullScreenIntent()` without `USE_FULL_SCREEN_INTENT` throws `SecurityException` on API 29+, and non-call or non-alarm apps on API 34+ are denied full-screen intent by default.
