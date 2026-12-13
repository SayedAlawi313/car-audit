# Compose Material 3 PullToRefreshBox vs Deprecated Accompanist / Material2 pullRefresh

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Material 3 PullToRefreshBox vs Deprecated Accompanist / Material2 pullRefresh]**: Mixing Material 2 `Modifier.pullRefresh` or Accompanist SwipeRefresh with Material 3 `1.3.0+` causes API conflicts and missing indicator state synchronization -> Use `androidx.compose.material3.pulltorefresh.PullToRefreshBox` (or `Modifier.pullToRefresh` with `rememberPullToRefreshState()`) and toggle `isRefreshing` around the coroutine fetch.
- **Source Context:** Generic Android Jetpack Compose Material 3 PullToRefreshBox audit
- **Evidence:** Mixing Material 2 `pullRefresh` or Accompanist SwipeRefresh with Material 3 `1.3.0+` causes API conflicts and unsynchronized indicator state
