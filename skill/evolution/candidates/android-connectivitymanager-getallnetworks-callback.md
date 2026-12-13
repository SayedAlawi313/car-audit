# ConnectivityManager.getAllNetworks() Polling Instead of NetworkCallback

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Use `ConnectivityManager.registerDefaultNetworkCallback()` or `registerNetworkCallback()` instead of polling `getAllNetworks()`.
- **Source Context:** Android `ConnectivityManager.getAllNetworks()` (API 21+, deprecated in API 31).
- **Evidence:** Polling `getAllNetworks()` is slow, deprecated in API 31, and misses transient network state transitions.
