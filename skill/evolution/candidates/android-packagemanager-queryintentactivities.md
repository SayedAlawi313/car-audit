# PackageManager queryIntentActivities
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[queryIntentActivities API 30]**: Package visibility blocks resolution -> Add <queries> block to AndroidManifest.xml for specific target intents
- **Source Context:** Generic Android PackageManager Intent resolution
- **Evidence:** resolveActivity returns null on Android 11+ even though target app is installed
