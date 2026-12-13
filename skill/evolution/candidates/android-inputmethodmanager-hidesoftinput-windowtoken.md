# InputMethodManager.hideSoftInputFromWindow() Silent Failure with Detached windowToken

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Prefer `WindowInsetsControllerCompat(window, decorView).hide(WindowInsetsCompat.Type.ime())` or pass a guaranteed attached `windowToken` instead of `activity.currentFocus?.windowToken` when hiding the soft keyboard.
- **Source Context:** Android `InputMethodManager.hideSoftInputFromWindow()` (all Android API levels).
- **Evidence:** Passing `activity.currentFocus?.windowToken` silently fails to dismiss the keyboard whenever `currentFocus` is `null` or its view is detached from the window.
