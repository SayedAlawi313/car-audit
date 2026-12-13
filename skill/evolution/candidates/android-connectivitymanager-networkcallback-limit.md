# ConnectivityManager TooManyRequestsException from Leaked NetworkCallbacks

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[ConnectivityManager TooManyRequestsException from Leaked NetworkCallbacks]**: Registering `ConnectivityManager.registerDefaultNetworkCallback()` or `requestNetwork()` per screen/ViewModel without a matching `unregisterNetworkCallback()` exhausts Android's per-UID limit of 100 outstanding network callbacks, crashing both app code and WorkManager network constraint trackers with `ConnectivityManager$TooManyRequestsException` -> Use a single application-scoped `NetworkCallback` singleton or pair every registration with `unregisterNetworkCallback()` in the corresponding lifecycle teardown.
- **Source Context:** Generic Android ConnectivityManager runtime audit
- **Evidence:** Leaked `NetworkCallback` registrations exceed the 100-callback per-UID limit, throwing `ConnectivityManager$TooManyRequestsException`
