# StrictMode.penaltyDeath() Left Enabled in Release Builds

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Gate `StrictMode` (especially `penaltyDeath()`) behind `applicationInfo.flags and ApplicationInfo.FLAG_DEBUGGABLE != 0` so it is never active in release builds.
- **Source Context:** Android `StrictMode.ThreadPolicy.Builder.penaltyDeath()` (API 9+).
- **Evidence:** Leaving `StrictMode.penaltyDeath()` enabled in release builds crashes production users on minor disk, network, or leaked-closable violations.
