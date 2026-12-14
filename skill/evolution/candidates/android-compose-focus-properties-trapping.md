# Compose Focus Properties Trapping
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Focus Properties Trapping]**: Relying on default 2D spatial focus routing in nested Compose TV/tablet/foldable layouts traps D-Pad/Tab focus; define explicit routes with `Modifier.focusProperties { ... }` or `Modifier.focusGroup()`.
- **Source Context:** Generic Android Compose focus routing (PR #94)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
