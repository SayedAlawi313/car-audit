# Geofence Registration Loss Across Reboot
- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Geofence Registration Loss Across Reboot]**: Assuming Play Services GeofencingClient geofences persist permanently across device reboots -> Re-register active geofences in a BroadcastReceiver listening for ACTION_BOOT_COMPLETED or ACTION_MY_PACKAGE_REPLACED.
- **Source Context:** Generic Android Play Services location and geofencing audit
- **Evidence:** Active geofences registered via GeofencingClient.addGeofences() are cleared by the OS upon device restart without throwing an explicit error.
