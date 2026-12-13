# Compose LazyColumn Inside verticalScroll Column Infinite Height Crash

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LazyColumn Inside verticalScroll Column Infinite Height Crash]**: Nesting a `LazyColumn` or `LazyVerticalGrid` inside a `Column(Modifier.verticalScroll(...))` or same-orientation lazy list passes infinite height constraints, throwing `IllegalStateException: Vertically scrollable component was measured with an infinity maximum height constraints` -> Remove the outer `verticalScroll` and place headers/footers directly inside the `LazyColumn` using `item { ... }`.
- **Source Context:** Generic Android Jetpack Compose LazyColumn constraints audit
- **Evidence:** Nesting `LazyColumn` inside `Modifier.verticalScroll` throws `IllegalStateException: Vertically scrollable component was measured with an infinity maximum height constraints`
