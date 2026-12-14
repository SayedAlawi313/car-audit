# ExoPlayer `Player.Listener` Static Memory Leak
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[ExoPlayer `Player.Listener` Static Memory Leak]**: Registering an Activity/Fragment as a `Player.Listener` on a singleton `ExoPlayer` in `onStart()` without `removeListener()` in `onStop()` leaks destroyed UI hierarchies across rotations -> Always pair `addListener` in `onStart()` with `removeListener` in `onStop()`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
