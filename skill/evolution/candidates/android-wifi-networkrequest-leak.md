# ConnectivityManager requestNetwork Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[requestNetwork Leak]**: Failing to unregister callback exhausts network requests -> Call unregisterNetworkCallback when network is no longer needed
- **Source Context:** Generic Android ConnectivityManager network requests
- **Evidence:** android.net.ConnectivityManager${TooManyRequestsException}: Too many NetworkRequests filed
