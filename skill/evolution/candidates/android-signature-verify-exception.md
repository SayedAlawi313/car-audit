# Signature verify SignatureException
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Signature verify Exception]**: verify() throws on malformed signature data -> Catch SignatureException and treat as verification failure
- **Source Context:** Generic Android Cryptographic Signature
- **Evidence:** java.security.SignatureException: invalid encoding for signature
