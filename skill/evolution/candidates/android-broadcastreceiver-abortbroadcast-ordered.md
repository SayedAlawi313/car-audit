# BroadcastReceiver.abortBroadcast() Called on Non-Ordered Broadcasts

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always guard `abortBroadcast()` inside `BroadcastReceiver.onReceive()` with `if (isOrderedBroadcast)`.
- **Source Context:** Android `BroadcastReceiver.abortBroadcast()` (all Android API levels).
- **Evidence:** Calling `abortBroadcast()` on a non-ordered broadcast throws `RuntimeException: BroadcastReceiver trying to return result during a non-ordered broadcast`.
