# Keystore AES GCM IV Reuse
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[AES GCM IV]**: Reusing IV for AES-GCM breaches security -> Always generate a random IV for encryption and store it with the ciphertext
- **Source Context:** Generic Android Keystore AES
- **Evidence:** java.security.InvalidAlgorithmParameterException: Caller-provided IV not permitted
