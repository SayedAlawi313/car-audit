# Vibrator vibrate(long) Deprecated
- **Target:** skill/playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[vibrate(long) Deprecated]**: Lacks amplitude control -> Migrate to Vibrator.vibrate(VibrationEffect.createOneShot())
- **Source Context:** Generic Android Vibrator haptics
- **Evidence:** Compiler warning: vibrate(long) is deprecated in API 26
