# ConnectivityManager NET_CAPABILITY_INTERNET Without NET_CAPABILITY_VALIDATED

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Check both `NET_CAPABILITY_INTERNET` and `NET_CAPABILITY_VALIDATED` on `NetworkCapabilities` before assuming internet reachability for background sync or API calls.
- **Source Context:** Android `ConnectivityManager` / `NetworkCapabilities` reachability checks (API 23+).
- **Evidence:** Checking only `NET_CAPABILITY_INTERNET` returns `true` on captive portals and walled-garden Wi-Fi networks that have no actual internet connectivity, causing syncs and network requests to fail.
