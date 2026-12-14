# Android Keystore Cipher.init(ENCRYPT_MODE) Rejecting Caller-Provided IV

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Omit `GCMParameterSpec` (and any caller-provided IV) when calling `Cipher.init(Cipher.ENCRYPT_MODE, key)` with an Android Keystore key, and read `cipher.iv` afterward for storage alongside the ciphertext.
- **Source Context:** Android Keystore `KeyGenParameterSpec` with randomized encryption enabled (API 23+).
- **Evidence:** Passing a caller-supplied IV to `Cipher.init(Cipher.ENCRYPT_MODE, key, spec)` with a Keystore key throws `InvalidAlgorithmParameterException: Caller-provided IV not permitted`.
