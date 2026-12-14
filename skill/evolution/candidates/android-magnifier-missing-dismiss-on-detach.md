# Magnifier Missing dismiss on Detach
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Magnifier Missing dismiss on Detach]**: Calling `Magnifier.show()` on Android 9+ (API 28+) without calling `magnifier.dismiss()` on `ACTION_UP`, `ACTION_CANCEL`, or `onDetachedFromWindow()` leaves the floating magnifier window attached after the gesture or host view ends -> Always call `magnifier.dismiss()` when touch tracking ends or the target `View` detaches, and guard `Magnifier` creation with `Build.VERSION.SDK_INT >= Build.VERSION_CODES.P`.
- **Source Context:** Generic Android Magnifier widget lifecycle audit
- **Evidence:** Floating `Magnifier` overlay remains stuck on screen or leaks window tokens when `dismiss()` is omitted on `ACTION_CANCEL` or view detach.
