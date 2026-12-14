# SwipeRefreshLayout setRefreshing Listener
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[setRefreshing Listener]**: Programmatic setRefreshing doesn't trigger listener -> Call onRefresh() manually if starting programmatic refresh
- **Source Context:** Generic Android SwipeRefreshLayout triggering
- **Evidence:** Progress spinner shows but data is not reloaded programmatically
