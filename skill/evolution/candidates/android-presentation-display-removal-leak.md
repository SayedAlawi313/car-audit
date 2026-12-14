# Presentation Dialog Leak on External Display Removal
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Presentation Dialog Leak on External Display Removal]**: Showing a `Presentation` on a secondary display obtained via `DisplayManager.getDisplays(DisplayManager.DISPLAY_CATEGORY_PRESENTATION)` without dismissing it in `onDisplayRemoved()` or `onStop()` leaks the `Presentation` window when the HDMI/Cast display disconnects -> Register a `DisplayManager.DisplayListener` and call `presentation.dismiss()` in `onDisplayRemoved()` and `onStop()`.
- **Source Context:** Generic Android secondary-display Presentation audit
- **Evidence:** `WindowLeaked` or stale `Presentation` window when an external display is unplugged without calling `dismiss()`.
