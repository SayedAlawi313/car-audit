# Compose Modifier.blur API 31 Gate
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Modifier.blur API 31 Gate]**: Applying `Modifier.blur()` unconditionally on API < 31 silently renders an unblurred UI because `RenderEffect` requires API 31+; gate behind `Build.VERSION.SDK_INT >= Build.VERSION_CODES.S` with a scrim/alpha fallback.
- **Source Context:** Generic Android Compose RenderEffect compatibility (PR #101)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
