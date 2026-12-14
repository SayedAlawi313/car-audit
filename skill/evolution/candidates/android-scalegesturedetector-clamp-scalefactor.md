# ScaleGestureDetector Unclamped ScaleFactor
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ScaleGestureDetector Unclamped ScaleFactor]**: Applying `ScaleGestureDetector.getScaleFactor()` directly to a view or matrix without clamping or guarding against `<= 0`, `NaN`, or extreme spikes during rapid multi-pointer transitions can invert or collapse the transform matrix -> Clamp `getScaleFactor()` to a safe `[minScale, maxScale]` range and ignore non-finite or non-positive values before updating transform state.
- **Source Context:** Generic Android pinch-to-zoom ScaleGestureDetector audit
- **Evidence:** Rapid pointer lift/re-touch during pinch-to-zoom produces `getScaleFactor()` spikes or `NaN` that corrupt `Matrix.postScale()`.
