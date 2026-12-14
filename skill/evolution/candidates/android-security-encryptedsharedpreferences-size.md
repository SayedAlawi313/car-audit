# EncryptedSharedPreferences Size Scaling
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[EncryptedSharedPreferences Size]**: Extreme decryption overhead on large files -> Use EncryptedSharedPreferences for tokens only, use EncryptedFile for large payloads
- **Source Context:** Generic Android Security Crypto
- **Evidence:** Activity launch delayed by 2 seconds while reading large EncryptedSharedPreferences file
