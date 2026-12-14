# Compose Modifier.padding() and clickable() Ordering Bugs

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Place `Modifier.clickable()` before `Modifier.padding()` when the padded area should be part of the touch target, and place `Modifier.background()` before `Modifier.padding()` for inner padding (or after for outer margin).
- **Source Context:** Jetpack Compose UI `Modifier` chain ordering (all Android API levels).
- **Evidence:** `Modifier` chains apply sequentially; `padding().clickable()` excludes the outer padding from the touch target, and `padding().background()` applies outer margin instead of inner padding.
