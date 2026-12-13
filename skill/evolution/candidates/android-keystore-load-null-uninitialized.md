# KeyStore.getInstance("AndroidKeyStore") Without load(null) Throwing KeyStoreException

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Always call `keyStore.load(null)` on `KeyStore.getInstance("AndroidKeyStore")` before calling `getKey()`, `getEntry()`, or `containsAlias()`.
- **Source Context:** Android `KeyStore.load(null)` with `AndroidKeyStore` (API 18+).
- **Evidence:** Accessing an `AndroidKeyStore` instance without first calling `load(null)` throws `KeyStoreException: Uninitialized keystore`.
