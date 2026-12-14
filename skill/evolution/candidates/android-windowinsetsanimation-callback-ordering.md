# WindowInsetsAnimation Callback Execution Order Jitter
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[WindowInsetsAnimation Callback Execution Order Jitter]**: Combining WindowInsetsAnimation.Callback with View.onApplyWindowInsets without checking animation phase state -> Synchronize layout updates during onProgress and postpone non-animating inset adjustments until onEnd to prevent IME transition flicker.
- **Source Context:** Generic Android WindowInsetsAnimation soft keyboard animation audit
- **Evidence:** Asynchronous calls to onApplyWindowInsets during active inset animations override intermediate bounds, causing layout jitter during soft keyboard transitions.
