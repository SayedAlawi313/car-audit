# WifiP2pManager Channel Leak and Nearby Permission Gate
- **Target:** `playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[WifiP2pManager Channel Leak and Nearby Permission Gate]**: Calling `WifiP2pManager.initialize()` without closing the returned `WifiP2pManager.Channel` on teardown (API 27+) leaks native binder resources, and calling `discoverPeers()` without `NEARBY_WIFI_DEVICES` (API 33+) or `ACCESS_FINE_LOCATION` (API 29-32) fails with `ERROR` -> Call `channel.close()` in `onDestroy()` on API 27+ and request `NEARBY_WIFI_DEVICES` (with `neverForLocation` if applicable) on API 33+ or `ACCESS_FINE_LOCATION` on older versions.
- **Source Context:** Generic Android Wi-Fi Direct (P2P) runtime audit
- **Evidence:** `WifiP2pManager.discoverPeers()` invokes `onFailure(WifiP2pManager.ERROR)` when `NEARBY_WIFI_DEVICES` is missing on Android 13+.
