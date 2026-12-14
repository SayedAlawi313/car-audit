# Compose `Dialog` `usePlatformDefaultWidth` bounds clip
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `Dialog` `usePlatformDefaultWidth` bounds clip]**: - **Compose `Dialog` `usePlatformDefaultWidth` bounds clip**: Leaving `DialogProperties(usePlatformDefaultWidth = true)` (default) restricts Compose `Dialog` width to ~400dp on tablets and foldables; set `usePlatformDefaultWidth = false` and control width via `Modifier.fillMaxWidth(...)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
