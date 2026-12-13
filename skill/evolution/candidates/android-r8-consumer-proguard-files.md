# R8 Library Keep Rules via consumerProguardFiles vs proguardFiles

- **Target:** `playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[R8 Library Keep Rules via consumerProguardFiles vs proguardFiles]**: Placing R8 keep rules in `proguardFiles` inside an Android library module (`com.android.library`) does not propagate them to consuming app release builds, causing R8 in the host app to strip reflection/serialization classes from the AAR -> Declare library keep rules using `consumerProguardFiles` in `defaultConfig` so AGP packages them into the AAR and applies them during the consuming app's R8 shrink step.
- **Source Context:** Generic Android Gradle Plugin library R8 configuration audit
- **Evidence:** Library keep rules in `proguardFiles` are ignored by consuming app R8 builds, stripping AAR reflection/serialization classes at release build time
