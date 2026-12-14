# PrintManager Requires Activity Context
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PrintManager Requires Activity Context]**: Calling `PrintManager.print()` using an `Application` or `Service` `Context` instead of an `Activity` `Context` fails to attach the system print-preview dialog, throwing `IllegalStateException` or `WindowManager.BadTokenException` -> Obtain `PrintManager` from the foreground `Activity` (`activity.getSystemService(PrintManager.class)`) and guard against `isFinishing()` / `isDestroyed()` before invoking `print()`.
- **Source Context:** Generic Android printing framework runtime audit
- **Evidence:** `PrintManager.print()` throws `IllegalStateException: Can print only from an activity` when invoked with a non-Activity `Context`.
