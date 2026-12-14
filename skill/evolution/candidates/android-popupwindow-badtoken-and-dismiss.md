# PopupWindow showAsDropDown Before Layout Token
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PopupWindow showAsDropDown Before Layout Token]**: Calling `PopupWindow.showAsDropDown()` or `showAtLocation()` during `onCreate()`/`onResume()` before the anchor `View` has a valid window token throws `WindowManager.BadTokenException`, and omitting `dismiss()` on teardown leaks the window -> Post `showAsDropDown()` via `anchor.post { if (anchor.isAttachedToWindow) ... }` and call `popupWindow.dismiss()` in `onDestroyView()`/`onStop()`.
- **Source Context:** Generic Android PopupWindow lifecycle audit
- **Evidence:** `WindowManager.BadTokenException: Unable to add window -- token null is not valid` when `showAsDropDown()` runs before the anchor is attached.
