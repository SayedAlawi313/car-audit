# Foldable Posture Detection via WindowInfoTracker and FoldingFeature

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Foldable Posture Detection via WindowInfoTracker and FoldingFeature]**: Hardcoding screen aspect-ratio heuristics for foldables misses tabletop (`HALF_OPENED` + `HORIZONTAL`) and book postures and ignores hinge bounds -> Collect `WindowInfoTracker.getOrCreate(context).windowLayoutInfo(activity)` with `collectAsStateWithLifecycle()` and inspect `FoldingFeature.state`, `orientation`, `isSeparating`, and `bounds`.
- **Source Context:** Generic Android WindowInfoTracker FoldingFeature audit
- **Evidence:** Aspect-ratio heuristics miss `HALF_OPENED` foldable postures and hinge bounds exposed by `WindowInfoTracker` / `FoldingFeature`
