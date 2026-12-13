# Compose DropdownMenu PopupProperties(focusable = true) Stealing IME Focus

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Set `properties = PopupProperties(focusable = false)` on `DropdownMenu` or `Popup` when building autocomplete or search-suggestion menus attached to an active `TextField`.
- **Source Context:** Jetpack Compose UI `DropdownMenu` and `PopupProperties` (all Android API levels).
- **Evidence:** `DropdownMenu` and `Popup` default to `PopupProperties(focusable = true)`, which steals window focus from the `TextField` and dismisses the soft keyboard on open.
