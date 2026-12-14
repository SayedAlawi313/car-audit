# Gradle FAIL_ON_PROJECT_REPOS Third-Party Plugins
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle FAIL_ON_PROJECT_REPOS Third-Party Plugins]**: Enabling `RepositoriesMode.FAIL_ON_PROJECT_REPOS` in `settings.gradle.kts` fails builds when third-party plugins inject project-level `repositories {}`; remove project-level `repositories {}` or temporarily use `PREFER_SETTINGS`.
- **Source Context:** Generic Android Gradle settings repository mode (PR #124)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
