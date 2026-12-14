# Vibrator vibrate(long) Deprecated
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[vibrate(long) Deprecated]**: Lacks amplitude control -> Migrate to Vibrator.vibrate(VibrationEffect.createOneShot())
- **Source Context:** Generic Android Vibrator haptics
- **Evidence:** Compiler warning: vibrate(long) is deprecated in API 26
