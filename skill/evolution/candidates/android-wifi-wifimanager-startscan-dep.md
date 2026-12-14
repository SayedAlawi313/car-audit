# WifiManager startScan deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[WifiManager startScan]**: Deprecated and severely rate-limited on modern OS -> Use WifiNetworkSpecifier or NetworkRequest for targeted connections
- **Source Context:** Generic Android WifiManager Scanning
- **Evidence:** Compiler warning: startScan() is deprecated in API 28 and returns stale results
