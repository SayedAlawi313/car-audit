# ConnectivityManager Callback Limit Exceeded
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[ConnectivityManager Callback Limit Exceeded]**: Registering multiple `NetworkCallback` instances (e.g., inside Compose recompositions or RecyclerView items) without unregistering them hits the system limit (100 per UID), crashing the app -> Maintain a single singleton `NetworkCallback` per application scope.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalStateException: Too many NetworkRequests filed
