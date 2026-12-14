# HandlerCompat createAsync VSync Alignment
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[HandlerCompat createAsync VSync Alignment]**: Posting time-sensitive UI or animation callbacks via a standard `Handler(Looper.getMainLooper())` can be blocked by synchronous `Choreographer` traversal barriers, whereas `HandlerCompat.createAsync(Looper.getMainLooper())` marks messages asynchronous (API 28+ / backported) -> Use `HandlerCompat.createAsync()` when posting frame-critical UI updates, and remove callbacks with `removeCallbacksAndMessages(null)` on teardown.
- **Source Context:** Generic Android HandlerCompat main-looper audit
- **Evidence:** Standard `Handler` messages are delayed behind `Choreographer` sync barriers during heavy layout passes, whereas `HandlerCompat.createAsync()` avoids sync-barrier stalls.
