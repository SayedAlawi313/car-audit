# Compose BoxWithConstraints / SubcomposeLayout Scroll Jank in Lazy Lists

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose BoxWithConstraints / SubcomposeLayout Scroll Jank in Lazy Lists]**: Using `BoxWithConstraints` or `SubcomposeLayout` inside `LazyColumn` / `LazyRow` items defers child composition to the measurement pass, incurring subcomposition overhead on every recycled or prefetched item and causing scroll jank -> Use `Modifier.fillMaxSize(fraction)`, `Modifier.layout`, or `LayoutModifierNode` for constraint-based sizing, and reserve `BoxWithConstraints` strictly for structural tree branching.
- **Source Context:** Generic Android Jetpack Compose performance runtime audit
- **Evidence:** `BoxWithConstraints` / `SubcomposeLayout` inside lazy list items triggers subcomposition during measurement, causing scroll jank
