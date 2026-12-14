# Compose LocalLifecycleOwner Version Mismatch
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LocalLifecycleOwner Version Mismatch]**: Mixing Compose UI < 1.7 with `lifecycle-runtime-compose` >= 2.8 causes `NoSuchMethodError` on `LocalLifecycleOwner` due to its package move; align BOM/lifecycle versions or import `androidx.lifecycle.compose.LocalLifecycleOwner`.
- **Source Context:** Generic Android Compose Lifecycle dependency alignment (PR #125)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
