# VibratorManager Deprecated Vibration Service
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[VibratorManager API 31 Deprecation]**: Accessing Context.VIBRATOR_SERVICE directly on Android 12+ (API 31) returns legacy Vibrator instead of system VibratorManager. -> Retrieve VibratorManager via context.getSystemService(Context.VIBRATOR_MANAGER_SERVICE) on API 31+.
- **Source Context:** VibratorManager haptic feedback
- **Evidence:** Runtime exception and validation trace for android-vibrator-manager-haptic-feedback
