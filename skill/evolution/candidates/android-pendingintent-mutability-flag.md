# PendingIntent Mutability Flag Requirement
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[PendingIntent Mutability Flag Requirement]**: Creating a `PendingIntent` without explicitly specifying `FLAG_MUTABLE` or `FLAG_IMMUTABLE` throws an `IllegalArgumentException` on Android 12+ -> Always specify the mutability flag, prioritizing `FLAG_IMMUTABLE` unless the intent requires runtime modifications (like direct reply actions).
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalArgumentException: ... must specify either FLAG_MUTABLE or FLAG_IMMUTABLE
