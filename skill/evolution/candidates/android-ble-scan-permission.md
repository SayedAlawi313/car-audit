# BLE Scan Without BLUETOOTH_SCAN Permission
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[BLE Scan Missing BLUETOOTH_SCAN Permission]**: Initiating Bluetooth LE scans on Android 12+ (API 31) without BLUETOOTH_SCAN permission and neverForLocation flag throws SecurityException. -> Declare BLUETOOTH_SCAN with android:neverForLocation in manifest and request runtime permission.
- **Source Context:** Bluetooth LE scan security
- **Evidence:** Runtime exception and validation trace for android-ble-scan-permission
