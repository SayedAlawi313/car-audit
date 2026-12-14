# Keystore KeyPermanentlyInvalidated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[KeyInvalidated]**: Adding new fingerprint invalidates old keys -> Catch KeyPermanentlyInvalidatedException and prompt user to re-authenticate with password
- **Source Context:** Generic Android Keystore Crypto
- **Evidence:** android.security.keystore.KeyPermanentlyInvalidatedException on cipher init
