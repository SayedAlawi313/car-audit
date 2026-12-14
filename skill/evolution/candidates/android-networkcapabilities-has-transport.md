# NetworkCapabilities hasTransport
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[hasTransport Validation]**: hasCapability does not check the physical medium -> Use hasTransport(TRANSPORT_WIFI) to verify WiFi connections
- **Source Context:** Generic Android NetworkCapabilities
- **Evidence:** App assumes it's on WiFi but is actually using cellular data with NET_CAPABILITY_INTERNET
