# SwipeRefreshLayout setRefreshing Listener
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[setRefreshing Listener]**: Programmatic setRefreshing doesn't trigger listener -> Call onRefresh() manually if starting programmatic refresh
- **Source Context:** Generic Android SwipeRefreshLayout triggering
- **Evidence:** Progress spinner shows but data is not reloaded programmatically
