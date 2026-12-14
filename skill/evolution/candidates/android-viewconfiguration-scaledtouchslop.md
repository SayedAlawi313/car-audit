# ViewConfiguration scaledTouchSlop Threshold
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[ViewConfiguration scaledTouchSlop Threshold]**: Hardcoding raw pixel drag thresholds (e.g. `10px`) misclassifies taps as drags on `xxxhdpi` screens; derive touch thresholds from `ViewConfiguration.get(context).scaledTouchSlop`.
- **Source Context:** Generic Android touch gesture thresholds (PR #128)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
