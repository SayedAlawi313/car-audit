# NetworkSecurityConfig User Trust Production Compromise
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[NetworkSecurityConfig User Trust Production Compromise]**: Placing `<certificates src="user"/>` inside `<base-config>` or `<domain-config>` instead of `<debug-overrides>` lets anyone install a user CA and MitM production HTTPS traffic -> Restrict user-installed CA trust strictly to `<debug-overrides>`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
