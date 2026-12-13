# ConnectivityManager NetworkCallback Unregister Leak
- **Target:** $(System.Collections.Hashtable.Target)
- **Rule:** * **[ConnectivityManager NetworkCallback Leak]**: Registering ConnectivityManager.NetworkCallback without unregistering via unregisterNetworkCallback in lifecycle callbacks throws IllegalArgumentException and leaks callbacks. -> Store NetworkCallback instance and call connectivityManager.unregisterNetworkCallback(callback) in onDestroy.
- **Source Context:** ConnectivityManager network callback
- **Evidence:** Runtime exception and validation trace for android-connectivity-manager-network-callback-leak
