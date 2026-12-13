# Vibrator.vibrate(long) Deprecated on API 26+ and VibratorManager on API 31+

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `VibrationEffect` (API 26+) and `VibratorManager.defaultVibrator` (API 31+) instead of deprecated `Vibrator.vibrate(long)` and `Context.VIBRATOR_SERVICE`.
- **Source Context:** Android `VibratorManager` and `VibrationEffect` (API 26+ and API 31+).
- **Evidence:** `Vibrator.vibrate(long)` was deprecated in API 26 and `Context.VIBRATOR_SERVICE` in API 31; using the legacy APIs misses modern haptic amplitude control and device-default vibrator routing.
