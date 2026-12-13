# BluetoothGatt autoConnect Latency Issue
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[BluetoothGatt autoConnect High Latency]**: Passing autoConnect = true to BluetoothDevice.connectGatt() for immediate pairing causes connection timeouts and slow discovery on peripheral disconnects. -> Use autoConnect = false for fast initial connection attempts and reserve true for background reconnection.
- **Source Context:** Bluetooth LE GATT connection
- **Evidence:** Runtime exception and validation trace for android-bluetooth-gatt-auto-connect
