# R8 Full Mode Stripping Reflected Default Constructors (NoSuchMethodException)

- **Target:** `playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[R8 Full Mode Stripping Reflected Default Constructors (NoSuchMethodException)]**: With `android.enableR8.fullMode=true` (default in AGP 8.0+), keeping a class via `-keep class Foo` no longer implicitly preserves its no-arg constructor `<init>()`, causing `NoSuchMethodException` at runtime when WorkManager `InputMerger`, serialization, or DI instantiates it via reflection -> Explicitly include `{ <init>(); }` in `-keep` rules for reflected classes or annotate the class/constructor with `@Keep`.
- **Source Context:** Generic Android Gradle Plugin R8 Full Mode audit
- **Evidence:** `-keep class Foo` under `enableR8.fullMode=true` strips `<init>()`, throwing `NoSuchMethodException` during reflection instantiation
