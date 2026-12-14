# BluetoothLeScanner.startScan() Missing stopScan() Hitting 5-Scans/30s Throttle

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pair `BluetoothLeScanner.startScan()` with a bounded timeout and `stopScan(callback)` in `onStop()` or `onDestroy()`.
- **Source Context:** Android `BluetoothLeScanner.stopScan()` (API 21+).
- **Evidence:** Leaving `startScan()` running without `stopScan()` drains BLE radio battery and triggers Android's 5-scans-per-30-seconds throttle (`SCAN_FAILED_APPLICATION_REGISTRATION_FAILED`).
