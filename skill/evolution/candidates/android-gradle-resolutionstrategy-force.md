# Gradle resolutionStrategy.force Downgrade Risk
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle resolutionStrategy.force Downgrade Risk]**: Using `configurations.all { resolutionStrategy.force(...) }` overrides transitive SDK requirements and can downgrade security patches or cause `NoSuchMethodError`; use `platform(...)` BOMs or `strictly(...)` constraints.
- **Source Context:** Generic Android Gradle dependency resolution (PR #100)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
