# NetworkCallback Leak
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[NetworkCallback Leak]**: Failing to unregister network callback leaks ConnectivityManager -> Unregister in onDestroy/onCleared
- **Source Context:** Generic Android ConnectivityManager audit
- **Evidence:** android.app.ServiceConnectionLeaked: Service com.android.network... has leaked
