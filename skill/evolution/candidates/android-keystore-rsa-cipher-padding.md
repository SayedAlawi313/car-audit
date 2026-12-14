# Keystore RSA Cipher Padding
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[RSA Padding]**: PKCS1 padding is vulnerable -> Use OAEP padding for new RSA cipher implementations
- **Source Context:** Generic Android Keystore RSA
- **Evidence:** Security audit flags use of RSA/ECB/PKCS1Padding as insecure
