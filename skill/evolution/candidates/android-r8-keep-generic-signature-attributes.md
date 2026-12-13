# R8 @Keep Not Preserving Generic Signature Attributes

- **Target:** playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** Add `-keepattributes Signature,InnerClasses,EnclosingMethod` in ProGuard/R8 rules when reflection or JSON serializers (such as Gson or Moshi) inspect generic types on `@Keep`-annotated classes.
- **Source Context:** R8 and AndroidX `@Keep` annotation (`androidx.annotation.Keep`, all Android API levels).
- **Evidence:** `@Keep` prevents R8 from shrinking or renaming the annotated class and its members, but does not preserve generic `Signature` or `InnerClasses` attributes unless `-keepattributes` is explicitly configured.
