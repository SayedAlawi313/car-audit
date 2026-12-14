# Build.SERIAL Deprecated
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Build.SERIAL Deprecated]**: Always returns 'UNKNOWN' on API 26+ -> Migrate to Build.getSerial() and request READ_PHONE_STATE
- **Source Context:** Generic Android Build serial number
- **Evidence:** Hardware identifier tracking fails because all devices report 'UNKNOWN'
