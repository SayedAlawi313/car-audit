# UsbManager requestPermission Prompt
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[UsbManager requestPermission]**: Prompt doesn't block -> Use a BroadcastReceiver to listen for ACTION_USB_PERMISSION result asynchronously
- **Source Context:** Generic Android UsbManager permissions
- **Evidence:** Code attempts to open USB device immediately after requesting permission and fails
