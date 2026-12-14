# CountDownTimer Not Cancelled in onDestroy() or onDispose Leaking Context

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always call `countDownTimer.cancel()` in `onDestroy()` (or `DisposableEffect.onDispose` in Compose) when starting a `CountDownTimer`.
- **Source Context:** Android `CountDownTimer` lifecycle management (all Android API levels).
- **Evidence:** Leaving a `CountDownTimer` running after the `Activity` or composable is destroyed keeps its internal `Handler` posting `onTick()` and `onFinish()` callbacks, leaking the context and risking crashes on detached UI updates.
