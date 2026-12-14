# OnBackInvokedCallback Suppresses Legacy onBackPressed
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[OnBackInvokedCallback Suppresses Legacy onBackPressed]**: Enabling `android:enableOnBackInvokedCallback="true"` on Android 13+ (API 33) or registering an `OnBackInvokedCallback` on `OnBackInvokedDispatcher` while still relying on `Activity.onBackPressed()` or `KeyEvent.KEYCODE_BACK` causes legacy back-handling logic (such as unsaved-draft dialogs or WebView history navigation) to be bypassed -> Migrate back-navigation handlers to `OnBackPressedCallback` (AndroidX `OnBackPressedDispatcher`) or `OnBackInvokedCallback`, and unregister callbacks when no longer active.
- **Source Context:** Generic Android predictive back navigation runtime audit
- **Evidence:** On API 33+ with predictive back enabled, `onBackPressed()` is never invoked when the system dispatches back via `OnBackInvokedDispatcher`.
