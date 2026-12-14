# Baseline Profile Omission Cold-Start Jank
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Baseline Profile Omission Cold-Start Jank]**: Shipping a Compose/Coroutines app without an `androidx.baselineprofile` forces ART to JIT-compile critical UI paths during startup and first scroll -> Generate and bundle `baseline-prof.txt` via `androidx.benchmark:benchmark-macro-junit4`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
