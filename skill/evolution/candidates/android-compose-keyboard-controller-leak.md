# Compose Keyboard Controller Hiding
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Focus]**: Navigating away from a text input screen without invoking `LocalSoftwareKeyboardController.current?.hide()` -> Leaves the soft keyboard active over the destination screen; invoke hide on submit or exit.
- **Source Context:** Generic Android Compose window focus audit
- **Evidence:** Compose text inputs do not automatically dismiss the IME when navigating between screens in single-activity architectures.
