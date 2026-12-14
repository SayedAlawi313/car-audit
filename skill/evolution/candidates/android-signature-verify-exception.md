# Signature verify SignatureException
- **Target:** skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** * **[Signature verify Exception]**: verify() throws on malformed signature data -> Catch SignatureException and treat as verification failure
- **Source Context:** Generic Android Cryptographic Signature
- **Evidence:** java.security.SignatureException: invalid encoding for signature
