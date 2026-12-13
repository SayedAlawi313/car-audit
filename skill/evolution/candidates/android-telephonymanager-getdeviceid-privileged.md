# TelephonyManager getDeviceId Privileged
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getDeviceId Privileged]**: API 29+ restricts IMEI to privileged apps -> Use generic device IDs (Settings.Secure.ANDROID_ID) for tracking
- **Source Context:** Generic Android TelephonyManager identifiers
- **Evidence:** java.lang.SecurityException: getDeviceId: The user 10000 does not meet the requirements to access device identifiers
