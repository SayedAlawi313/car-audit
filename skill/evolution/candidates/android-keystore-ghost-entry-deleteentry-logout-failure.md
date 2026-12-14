# Keystore Ghost Entry `deleteEntry` Logout Failure
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Keystore Ghost Entry `deleteEntry` Logout Failure]**: Clearing `SharedPreferences` and local DBs on logout without calling `KeyStore.deleteEntry(alias)` leaves cryptographic keys and biometric tokens intact across accounts -> Explicitly call `keyStore.deleteEntry(alias)` for all session keys during logout.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
