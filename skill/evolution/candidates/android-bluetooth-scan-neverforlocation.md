# Android 12+ BLUETOOTH_SCAN Location Prompt & Filtered Beacons (neverForLocation)

- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Android 12+ BLUETOOTH_SCAN Location Prompt & Filtered Beacons (neverForLocation)]**: Declaring `BLUETOOTH_SCAN` on API 31+ without `android:usesPermissionFlags="neverForLocation"` forces apps to also request `ACCESS_FINE_LOCATION` for BLE scanning, while adding `neverForLocation` filters out location-identifying BLE beacons -> Add `android:usesPermissionFlags="neverForLocation"` to `BLUETOOTH_SCAN` when scanning non-location peripherals, and omit it (requesting `ACCESS_FINE_LOCATION`) only when beacon positioning is required.
- **Source Context:** Generic Android 12+ BLUETOOTH_SCAN permission runtime audit
- **Evidence:** `BLUETOOTH_SCAN` without `neverForLocation` requires `ACCESS_FINE_LOCATION`, while `neverForLocation` filters out location-identifying BLE beacons
