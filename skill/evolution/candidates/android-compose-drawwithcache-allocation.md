# Compose Per-Frame Path / Brush Allocation in drawBehind vs drawWithCache

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Per-Frame Path / Brush Allocation in drawBehind vs drawWithCache]**: Allocating `Path`, `Brush.linearGradient`, or `ShaderBrush` inside `Modifier.drawBehind` or `Modifier.drawWithContent` re-allocates objects on every animation frame, causing GC churn and jank -> Use `Modifier.drawWithCache { val brush = ...; onDrawBehind { ... } }` so size/density-dependent graphics objects are cached until layout bounds change.
- **Source Context:** Generic Android Jetpack Compose drawWithCache performance audit
- **Evidence:** Allocating `Path` or `Brush` inside `drawBehind`/`drawWithContent` instead of `drawWithCache` causes per-frame GC churn
