# Gradle Configuration Cache Task.project Access
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle Configuration Cache Task.project Access]**: Enabling `org.gradle.configuration-cache=true` fails builds when custom tasks access `Task.project` or `Project.exec` at execution time; inject `ExecOperations` / `ProviderFactory` / `ValueSource` via `@Inject`.
- **Source Context:** Generic Android Gradle configuration cache (PR #122)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
