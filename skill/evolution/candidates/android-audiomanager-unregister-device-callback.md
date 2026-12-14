# AudioManager.registerAudioDeviceCallback() Missing unregisterAudioDeviceCallback()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pair `AudioManager.registerAudioDeviceCallback(callback, handler)` with `unregisterAudioDeviceCallback(callback)` in `onStop()` or `onDestroy()`.
- **Source Context:** Android `AudioManager.registerAudioDeviceCallback()` (API 23+).
- **Evidence:** Registering an `AudioDeviceCallback` without unregistering it on teardown leaks the callback and its captured `Context`.
