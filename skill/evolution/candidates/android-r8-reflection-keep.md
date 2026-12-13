# R8 Proguard Shrinking Missing Keep Rules for Reflection Serialization
- **Target:** `playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[R8 Reflection Serialization Obfuscation Crash]**: Omitting explicit `-keep` rules or `@Keep` annotations for data classes deserialized via reflection-based JSON serializers (Gson/Moshi) results in runtime `NoSuchFieldException` or Null Pointer Exceptions in release builds after R8 obfuscation -> Add `@Keep` annotations or precise `-keepclassmembers` rules for all reflective data models.
- **Source Context:** Android R8 compiler optimization and Proguard keep rules audit
- **Evidence:** Release build runtime crash `NoSuchFieldException` when accessing obfuscated property names during JSON parsing.
