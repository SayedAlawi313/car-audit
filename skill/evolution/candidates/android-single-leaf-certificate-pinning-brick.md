# Single-Leaf Certificate Pinning Brick
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Single-Leaf Certificate Pinning Brick]**: Hardcoding only the current leaf certificate pin in OkHttp `CertificatePinner` locks out all users with `SSLPeerUnverifiedException` on certificate rotation -> Pin the Intermediate/Root CA and always include at least one backup pin.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
