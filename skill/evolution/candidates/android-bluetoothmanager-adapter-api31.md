# BluetoothAdapter.getDefaultAdapter() Deprecated on API 31+

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Retrieve `BluetoothAdapter` via `context.getSystemService(BluetoothManager::class.java)?.adapter` instead of the deprecated `BluetoothAdapter.getDefaultAdapter()`, and null-check for devices without Bluetooth hardware.
- **Source Context:** Android `BluetoothManager.getAdapter()` (API 18+; `BluetoothAdapter.getDefaultAdapter()` deprecated in API 31).
- **Evidence:** `BluetoothAdapter.getDefaultAdapter()` is deprecated in API 31 and returns `null` on devices without Bluetooth hardware.
