# JobScheduler VPN Unmetered Network Type Mapping
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[JobScheduler VPN Unmetered Network Type Mapping]**: Requesting `NetworkType.NETWORK_TYPE_UNMETERED` in `JobInfo` may incorrectly treat metered VPN connections as unmetered on certain Android 10+ OEM variants, causing unexpected data usage -> Avoid relying solely on JobScheduler network constraints for heavy background downloads; verify `ConnectivityManager.isActiveNetworkMetered()` right before starting the download.
- **Source Context:** Generic Android Offline Sync and Background Jobs audit
- **Evidence:** High data usage reports on cellular networks when an active VPN incorrectly masks the connection as Wi-Fi or Unmetered to the JobScheduler.
