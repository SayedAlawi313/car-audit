# Compose `detectTapGestures` child event swallowing
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Compose `detectTapGestures` child event swallowing]**: - **Compose `detectTapGestures` child event swallowing**: Applying `Modifier.pointerInput { detectTapGestures { ... } }` or `draggable` on a parent container swallows touch events before child `clickable` buttons receive them; use `Modifier.clickable` or `PointerEventPass` so children consume first.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
