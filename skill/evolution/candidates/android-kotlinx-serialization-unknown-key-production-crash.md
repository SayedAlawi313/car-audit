# `kotlinx.serialization` unknown key production crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`kotlinx.serialization` unknown key production crash]**: - **`kotlinx.serialization` unknown key production crash**: Using default `Json { }` (`ignoreUnknownKeys = false`) crashes Android/KMP clients with `UnknownFieldException` whenever a backend adds a new JSON field; configure `Json { ignoreUnknownKeys = true; coerceInputValues = true }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
