# Compose `AndroidView` legacy component leak
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `AndroidView` legacy component leak]**: - **Compose `AndroidView` legacy component leak**: Embedding stateful Views (`MapView`, `PlayerView`, `AdView`) in `AndroidView` without `onRelease` leaves native listeners and hardware decoders alive after leaving composition; implement `onRelease = { it.onDestroy() }` to clean up.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
