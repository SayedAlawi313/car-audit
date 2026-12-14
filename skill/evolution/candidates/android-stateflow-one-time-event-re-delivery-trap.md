# `StateFlow` one-time event re-delivery trap
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`StateFlow` one-time event re-delivery trap]**: - **`StateFlow` one-time event re-delivery trap**: Emitting navigation or snackbar events via `StateFlow` re-delivers the last event on rotation/resubscription; use `Channel<UIEvent>(Channel.BUFFERED)` exposed via `receiveAsFlow()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
