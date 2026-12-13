# Compose Modifier.weight() Inside verticalScroll Column Collapsing

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Do not use `Modifier.weight()` on children of a `Column` with `Modifier.verticalScroll(...)` (or `Row` with `horizontalScroll(...)`); use fixed/intrinsic sizing or `LazyColumn` instead.
- **Source Context:** Jetpack Compose Foundation `ColumnScope.weight()` with `verticalScroll` (all Android API levels).
- **Evidence:** `verticalScroll` measures children with infinite max height constraints, causing `Modifier.weight(1f)` to collapse the child to 0 height or throw.
