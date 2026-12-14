# PhotoPicker URI persistable permission crash
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[PhotoPicker URI persistable permission crash]**: - **PhotoPicker URI persistable permission crash**: Calling `takePersistableUriPermission()` on URIs from `PickVisualMedia` throws `SecurityException` because PhotoPicker URIs are ephemeral; copy the stream to app-specific cache immediately for background uploads, or use `ACTION_OPEN_DOCUMENT` if persistence is required.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
