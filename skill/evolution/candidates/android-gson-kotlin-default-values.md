# Gson Kotlin Default Values Overwrite
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Gson Kotlin Default Values Overwrite]**: Deserializing JSON with missing keys into Kotlin `data class`es via Gson uses `Unsafe` allocation and overwrites non-null default parameters with `0`/`false`/`null`; use `Moshi` or `kotlinx.serialization`.
- **Source Context:** Generic Android Kotlin JSON deserialization (PR #98)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
