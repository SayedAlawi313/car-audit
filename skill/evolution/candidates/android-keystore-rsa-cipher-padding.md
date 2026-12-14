# Keystore RSA Cipher Padding
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[RSA Padding]**: PKCS1 padding is vulnerable -> Use OAEP padding for new RSA cipher implementations
- **Source Context:** Generic Android Keystore RSA
- **Evidence:** Security audit flags use of RSA/ECB/PKCS1Padding as insecure
