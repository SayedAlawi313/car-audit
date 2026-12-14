# KeyStore SecretKeyEntry ClassCast
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[KeyStore getEntry Cast]**: Casting PrivateKeyEntry to SecretKeyEntry crashes -> Verify entry type using instanceof before casting
- **Source Context:** Generic Android KeyStore Retrieval
- **Evidence:** java.lang.ClassCastException: java.security.KeyStore$PrivateKeyEntry cannot be cast to java.security.KeyStore$SecretKeyEntry
