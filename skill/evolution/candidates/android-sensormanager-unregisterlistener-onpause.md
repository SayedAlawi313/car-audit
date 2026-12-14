# SensorManager.registerListener() Missing unregisterListener() in onPause()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pair `SensorManager.registerListener()` with `SensorManager.unregisterListener()` in `onPause()` (or `DisposableEffect.onDispose` in Compose).
- **Source Context:** Android `android.hardware.SensorManager` listener registration (all Android API levels).
- **Evidence:** Leaving a `SensorEventListener` registered when the `Activity` or composable goes to the background keeps hardware sensors active, draining battery and leaking the `Activity`/`View` context.
