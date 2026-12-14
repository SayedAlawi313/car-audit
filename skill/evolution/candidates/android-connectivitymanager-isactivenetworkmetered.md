# ConnectivityManager isActiveNetworkMetered Large Downloads
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[ConnectivityManager isActiveNetworkMetered Large Downloads]**: Starting large media downloads, backups, or model updates without checking `ConnectivityManager.isActiveNetworkMetered` (or `NetworkCapabilities.NET_CAPABILITY_NOT_METERED`) consumes user cellular data unexpectedly -> Check `isActiveNetworkMetered` before large transfers, or schedule them with `WorkManager` `NetworkType.UNMETERED` constraints unless the user explicitly opts in.
- **Source Context:** Generic Android ConnectivityManager metered-network audit
- **Evidence:** Large background asset downloads run over cellular/metered Wi-Fi hotspots when `isActiveNetworkMetered` is not checked.
