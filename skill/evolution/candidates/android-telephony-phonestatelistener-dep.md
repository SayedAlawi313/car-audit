# PhoneStateListener Deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[PhoneStateListener Deprecated]**: Fails on Android 12+ -> Migrate to TelephonyCallback for listening to telephony states
- **Source Context:** Generic Android TelephonyManager events
- **Evidence:** Compiler warning: PhoneStateListener is deprecated in API 31
