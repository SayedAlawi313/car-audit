# Foreground Service Start Not Allowed Exception on Android 14+
- **Target:** $target
- **Rule:** * **[Foreground Service Start Not Allowed Exception on Android 14+]**: Using startForegroundService without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android startForegroundService runtime audit
- **Evidence:** Launching foreground service from background BroadcastReceiver without valid BAL exemption token throws ForegroundServiceStartNotAllowedException.
