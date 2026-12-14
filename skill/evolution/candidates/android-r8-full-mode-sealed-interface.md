# R8 Full Mode Sealed Interface Subclass Stripping
- **Target:** playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** * **[R8 Full Mode Sealed Interface Subclass Stripping]**: Enabling R8 full mode when using polymorphic serialization or dynamic reflection over Kotlin sealed interfaces -> Retain permitted subclass metadata by adding explicit R8 keep rules (-keepattributes PermittedSubclasses, InnerClasses, Signature) or applying @Keep annotations to polymorphic sealed class hierarchies.
- **Source Context:** Generic Android Gradle Plugin R8 code shrinking audit
- **Evidence:** R8 full mode tree shaking strips uninstantiated sealed interface implementations, causing kotlinx.serialization.SerializationException or ClassNotFoundException during runtime polymorphic deserialization.
