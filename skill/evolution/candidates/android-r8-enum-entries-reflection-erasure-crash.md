# Candidate: R8 Full Mode Kotlin Enum Entries Reflection Name Erasure Crash

Target: skill/playbooks/technology/software/mobile/proguard-r8-rules.md
Rule: Kotlin Enum.entries reflection minified under R8 full mode strips enum constant names during optimization, throwing NoSuchFieldError or IllegalArgumentException at runtime. Preserve enum names with -keepclassmembers enum * { public static **[] values(); public static ** valueOf(java.lang.String); }.
Source Context: Production release build using Kotlin Enum.entries for dynamic JSON serialization
Evidence: Release binary crash log throwing java.lang.NoSuchFieldError on Enum.entries iteration after R8 full mode shrinking erased internal enum constant metadata.
