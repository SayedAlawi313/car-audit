# Keystore StrongBox Fallback
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Keystore Hardware]**: Enforcing `setIsStrongBoxBacked(true)` without catching `StrongBoxUnavailableException` -> Crashes key generation on devices lacking dedicated Secure Elements; catch exception and fall back to standard TEE.
- **Source Context:** Generic Android Keystore hardware security audit
- **Evidence:** StrongBox Keymaster hardware is optional; `KeyGenParameterSpec` throws `StrongBoxUnavailableException` on unsupported devices.
