# R8 Enum `@SerializedName` Deserialization Crash
- **Target:** `skill/playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[R8 Enum `@SerializedName` Deserialization Crash]**: Using `@SerializedName` or `@Json` on Kotlin `enum class` constants without R8 keep rules strips `values()`/`valueOf()` or enum fields in release builds, causing `NullPointerException` or `JsonSyntaxException` in Retrofit/Gson -> Add `-keepclassmembers enum * { *; }` (or `@Keep` on serialized enums) in `proguard-rules.pro`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
