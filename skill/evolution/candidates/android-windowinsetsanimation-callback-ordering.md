# WindowInsetsAnimation Callback Execution Order Jitter
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[WindowInsetsAnimation Callback Execution Order Jitter]**: Combining WindowInsetsAnimation.Callback with View.onApplyWindowInsets without checking animation phase state -> Synchronize layout updates during onProgress and postpone non-animating inset adjustments until onEnd to prevent IME transition flicker.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
