# BluetoothAdapter enable deprecated
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[BluetoothAdapter enable]**: Silent enable is deprecated and fails on Android 13+ -> Use ACTION_REQUEST_ENABLE intent to prompt the user
- **Source Context:** Generic Android Bluetooth Adapter
- **Evidence:** Compiler warning: enable() is deprecated in API 33 and may return false without prompting
