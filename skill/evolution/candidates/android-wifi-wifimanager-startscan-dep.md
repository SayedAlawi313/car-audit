# WifiManager startScan deprecated
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[WifiManager startScan]**: Deprecated and severely rate-limited on modern OS -> Use WifiNetworkSpecifier or NetworkRequest for targeted connections
- **Source Context:** Generic Android WifiManager Scanning
- **Evidence:** Compiler warning: startScan() is deprecated in API 28 and returns stale results
