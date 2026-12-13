# SensorManager.getDefaultSensor() Returning null on Devices Without Hardware Sensor

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Always null-check the `Sensor?` returned by `sensorManager.getDefaultSensor(type)` before calling `registerListener()`.
- **Source Context:** Android `SensorManager.getDefaultSensor()` (API 3+).
- **Evidence:** `getDefaultSensor(type)` returns `null` on emulators and devices lacking that hardware sensor (such as `TYPE_STEP_COUNTER` or `TYPE_GYROSCOPE`).
