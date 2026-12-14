# Lint `abortOnError = false` ship-blocker
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Lint `abortOnError = false` ship-blocker]**: - **Lint `abortOnError = false` ship-blocker**: Setting `lint { abortOnError = false }` or `checkReleaseBuilds = false` silently ships `MissingPermission`, `NewApi`, and `ExportedReceiver` bugs; use `lint { baseline = file("lint-baseline.xml") }` instead.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
