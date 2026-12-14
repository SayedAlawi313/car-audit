# Compose `NavHost` unencoded URL string crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `NavHost` unencoded URL string crash]**: - **Compose `NavHost` unencoded URL string crash**: Passing unencoded URLs or paths (``https` URL`) into string-based `NavHost` routes throws `IllegalArgumentException`; URL-encode route arguments or migrate to Kotlinx Serialization type-safe routes.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
