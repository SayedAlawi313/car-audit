# Gradle Configuration Cache execution break
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle Configuration Cache execution break]**: - **Gradle Configuration Cache execution break**: Calling `project.exec`, `System.getenv()`, or `project.tasks` at task execution time breaks `org.gradle.configuration-cache=true`; use `providers.exec { }` and `providers.environmentVariable(...)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
