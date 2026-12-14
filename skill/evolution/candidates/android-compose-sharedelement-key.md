# Compose Modifier.sharedElement Key
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Modifier.sharedElement Key]**: Using `Modifier.sharedElement()` without a matching `rememberSharedContentState(key = ...)` across `AnimatedContent` branches causes visual snaps; wrap both in `SharedTransitionLayout` with identical stable keys.
- **Source Context:** Generic Android Compose SharedTransitionLayout (PR #132)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
