# BluetoothGatt 133 status
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[BluetoothGatt 133]**: Connecting without closing previous GATT causes 133 error -> Always call gatt.close() on disconnect
- **Source Context:** Generic Android Bluetooth Low Energy
- **Evidence:** BluetoothGatt callback receives status 133 (GATT_ERROR) on connection attempt
