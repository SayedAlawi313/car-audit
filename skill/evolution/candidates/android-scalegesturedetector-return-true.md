# ScaleGestureDetector onScale Return True
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ScaleGestureDetector onScale Return True]**: Returning `false` from `ScaleGestureDetector.onScale()` prevents resetting `scaleFactor` and causes exponential zoom jumps; return `true` once the scale delta is consumed.
- **Source Context:** Generic Android ScaleGestureDetector touch handling (PR #127)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
