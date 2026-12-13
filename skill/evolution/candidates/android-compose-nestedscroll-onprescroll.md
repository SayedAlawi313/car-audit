# Compose NestedScrollConnection onPreScroll Consumption Starving Child Lists

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose NestedScrollConnection onPreScroll Consumption Starving Child Lists]**: Returning the full `available` `Offset` from `NestedScrollConnection.onPreScroll()` unconditionally starves child `LazyColumn` / scrollable containers of scroll events even when a collapsing header is already fully expanded or collapsed -> Consume only the delta actually applied to the parent and return `Offset.Zero` when no parent scroll is needed so child scrollables receive the remaining delta.
- **Source Context:** Generic Android Jetpack Compose NestedScrollConnection runtime audit
- **Evidence:** Returning full `available` from `onPreScroll()` unconditionally starves child `LazyColumn` scrollables of remaining scroll delta
