# BluetoothGatt 133 status
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[BluetoothGatt 133]**: Connecting without closing previous GATT causes 133 error -> Always call gatt.close() on disconnect
- **Source Context:** Generic Android Bluetooth Low Energy
- **Evidence:** BluetoothGatt callback receives status 133 (GATT_ERROR) on connection attempt
