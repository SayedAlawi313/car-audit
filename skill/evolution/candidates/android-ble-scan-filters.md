# BluetoothLeScanner filters
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[BLE Scan Filters]**: Unfiltered background scans are dropped when screen turns off -> Always provide at least one ScanFilter for background scanning
- **Source Context:** Generic Android BLE Scanning
- **Evidence:** onScanResult stops firing immediately after device screen turns off
