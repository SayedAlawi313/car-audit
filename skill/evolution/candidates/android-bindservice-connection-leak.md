# `bindService` connection leak
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`bindService` connection leak]**: - **`bindService` connection leak**: Calling `bindService(..., BIND_AUTO_CREATE)` without symmetric `unbindService()` in `onStop()`/`onDestroy()` throws `ActivityHasLeakedServiceConnection` and leaks the bound service; pair `bindService()` in `onStart()` with `unbindService()` in `onStop()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
