# SensorManager SENSOR_DELAY_FASTEST Requiring HIGH_SAMPLING_RATE_SENSORS on API 31+

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Declare `android.permission.HIGH_SAMPLING_RATE_SENSORS` in `AndroidManifest.xml` when registering a `SensorEventListener` with `SENSOR_DELAY_FASTEST` (or a sampling period under 5ms / over 200Hz) on API 31+.
- **Source Context:** Android 12 (API 31+) `SensorManager` high sampling rate permission.
- **Evidence:** Registering a `SensorEventListener` with `SENSOR_DELAY_FASTEST` on API 31+ without `HIGH_SAMPLING_RATE_SENSORS` throws `SecurityException` at runtime.
