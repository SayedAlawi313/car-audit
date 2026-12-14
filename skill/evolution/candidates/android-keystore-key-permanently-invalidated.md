# Keystore Key Permanently Invalidated
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Keystore Key Permanently Invalidated]**: Android Keystore keys generated with `setInvalidatedByBiometricEnrollment(true)` become permanently invalidated if the user adds a new fingerprint in OS settings -> Catch `KeyPermanentlyInvalidatedException` on `Cipher.init()`, delete the old key, generate a new one, and prompt the user to re-authenticate with their password.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** android.security.keystore.KeyPermanentlyInvalidatedException: Key permanently invalidated
