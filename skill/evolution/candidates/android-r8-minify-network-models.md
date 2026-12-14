# R8 Minify Network Models
- **Target:** playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[R8 Obfuscation]**: Enabling minifyEnabled true without @Keep on data classes -> Serialization libraries crash at runtime trying to parse JSON into stripped fields; use @Keep or explicit ProGuard rules for network models.
- **Source Context:** Generic Android Gradle R8 optimization audit
- **Evidence:** Prevents runtime NullPointerException or empty model objects after release builds obfuscate field names.
