# Compose SubcomposeLayout Performance Penalty
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose SubcomposeLayout Performance Penalty]**: Using `BoxWithConstraints` (which uses `SubcomposeLayout`) for simple conditional rendering blocks the composition phase until the layout phase, causing UI jitter on low-end devices -> Use `Modifier.onSizeChanged` or standard `Layout` for trivial sizing logic to keep composition deferred and parallelized.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Macrobenchmark shows high 'Compose Layout' times leading to dropped frames during initial rendering.
