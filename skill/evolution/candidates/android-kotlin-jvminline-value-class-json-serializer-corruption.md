# Kotlin `@JvmInline value class` JSON serializer corruption
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Kotlin `@JvmInline value class` JSON serializer corruption]**: - **Kotlin `@JvmInline value class` JSON serializer corruption**: Serializing `@JvmInline value class` DTOs with reflection-based Gson/Moshi without custom `TypeAdapter`s wraps primitives in extra objects (`{"id":"123"}` instead of `"123"`); use `kotlinx.serialization` or register custom adapters.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
