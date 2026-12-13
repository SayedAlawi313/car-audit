# Per-App Language Persistence Failure on API <= 32 Without AppLocalesMetadataHolderService

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Per-App Language Persistence Failure on API <= 32 Without AppLocalesMetadataHolderService]**: Calling `AppCompatDelegate.setApplicationLocales()` on Android 12 (API 32) and lower without declaring `AppLocalesMetadataHolderService` (`autoStoreLocales=true`) in `AndroidManifest.xml` fails to persist the selected locale across app restarts, while enabling `autoStoreLocales=true` triggers a main-thread `StrictMode` disk-read warning -> Declare `AppLocalesMetadataHolderService` with `autoStoreLocales=true` for automatic backward-compatible storage on API <= 32, or manage locale persistence asynchronously if `StrictMode` disk-read violations are disallowed.
- **Source Context:** Generic Android AppCompat per-app language runtime audit
- **Evidence:** Calling `AppCompatDelegate.setApplicationLocales()` on API <= 32 without `AppLocalesMetadataHolderService` loses the selected locale across app restarts
