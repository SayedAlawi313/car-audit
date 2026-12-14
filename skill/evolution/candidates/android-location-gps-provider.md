# LocationManager GPS_PROVIDER enabled
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[GPS_PROVIDER Disabled]**: Requesting updates from disabled provider fails silently -> Check isProviderEnabled() and prompt user to enable location
- **Source Context:** Generic Android LocationManager provider
- **Evidence:** Location updates never arrive because GPS is turned off globally
