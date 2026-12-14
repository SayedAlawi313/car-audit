# ConnectivityManager getActiveNetworkInfo
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[getActiveNetworkInfo Deprecated]**: Returns stale legacy info -> Migrate to getNetworkCapabilities(getActiveNetwork())
- **Source Context:** Generic Android ConnectivityManager network state
- **Evidence:** Compiler warning: getActiveNetworkInfo is deprecated in API 29
