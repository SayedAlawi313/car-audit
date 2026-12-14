# EncryptedSharedPreferences Main Thread
- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[Security Storage]**: Calling EncryptedSharedPreferences.create on the main thread -> Causes heavy cryptographic key generation overhead leading to ANRs; offload initialization to Dispatchers.IO.
- **Source Context:** Generic Android Jetpack Security runtime audit
- **Evidence:** Hardware-backed Keystore operations during create block the UI thread, causing StrictMode IO violations.
