# Activity isInMultiWindowMode Configuration Change Assumptions
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Activity isInMultiWindowMode Configuration Change Assumptions]**: Assuming `Activity` width equals screen width or locking `screenOrientation` in split-screen/freeform mode (`isInMultiWindowMode == true`) causes clipped layouts and ignored orientation requests on foldables and tablets -> Use `WindowMetricsCalculator.computeCurrentWindowMetrics()` instead of `Display` metrics, and respond to `onMultiWindowModeChanged()` / `onConfigurationChanged()`.
- **Source Context:** Generic Android multi-window and foldable layout audit
- **Evidence:** Fixed-orientation or `Display.getMetrics()` layouts clip or misalign when `isInMultiWindowMode` is `true`.
