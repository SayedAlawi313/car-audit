# UsbManager requestPermission Prompt
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[UsbManager requestPermission]**: Prompt doesn't block -> Use a BroadcastReceiver to listen for ACTION_USB_PERMISSION result asynchronously
- **Source Context:** Generic Android UsbManager permissions
- **Evidence:** Code attempts to open USB device immediately after requesting permission and fails
