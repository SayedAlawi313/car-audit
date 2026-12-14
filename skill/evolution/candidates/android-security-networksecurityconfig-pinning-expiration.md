# NetworkSecurityConfig Pin Expiration Hard Failure
- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[NetworkSecurityConfig Pin Expiration Hard Failure]**: Hardcoding certificate pin set expiration dates in network security configuration XML without dynamic fallback endpoints -> Specify an explicit fallback pin hash set or maintain dynamic OTA update mechanisms to prevent hard SSL handshake failures upon pin expiration.
- **Source Context:** Generic Android Network Security Configuration certificate pinning audit
- **Evidence:** Expired pin-set XML dates force OkHttp and Android TrustManager to reject valid server certificates, blocking network communication.
