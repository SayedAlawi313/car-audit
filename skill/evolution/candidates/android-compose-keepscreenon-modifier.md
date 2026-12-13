# Compose Screen Dimming During Media Playback Without Modifier.keepScreenOn()

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Screen Dimming During Media Playback Without Modifier.keepScreenOn()]**: Relying on `window.addFlags(FLAG_KEEP_SCREEN_ON)` imperatively in `onCreate()` keeps the screen awake even when playback pauses, whereas `Modifier.keepScreenOn()` (Compose UI 1.9.0+) ties wakefulness to composition -> Apply `Modifier.keepScreenOn()` conditionally (`if (isPlaying) Modifier.keepScreenOn() else Modifier`) so the screen stays awake only while media is actively playing.
- **Source Context:** Generic Android Jetpack Compose Modifier.keepScreenOn() runtime audit
- **Evidence:** Imperative `FLAG_KEEP_SCREEN_ON` keeps the screen awake when playback pauses, whereas conditional `Modifier.keepScreenOn()` ties wakefulness to composition
