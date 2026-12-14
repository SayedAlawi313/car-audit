# Compose `TextField` asynchronous mutation conflict
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `TextField` asynchronous mutation conflict]**: - **Compose `TextField` asynchronous mutation conflict**: Overwriting active `TextField` state from background Flow/WebSocket emissions while the user is typing reverts keystrokes; keep active input in local UI state and sync on focus loss or submit.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
