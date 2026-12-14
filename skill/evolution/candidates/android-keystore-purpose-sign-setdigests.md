# Android Keystore PURPOSE_SIGN Key Missing setDigests(DIGEST_SHA256)

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Call `setDigests(KeyProperties.DIGEST_SHA256, ...)` on `KeyGenParameterSpec.Builder` when generating an Android Keystore key with `PURPOSE_SIGN`.
- **Source Context:** Android Keystore `KeyGenParameterSpec.Builder.setDigests()` (API 23+).
- **Evidence:** Generating a `PURPOSE_SIGN` Keystore key without `setDigests(...)` causes `Signature.initSign(key)` to fail with `InvalidKeyException`.
