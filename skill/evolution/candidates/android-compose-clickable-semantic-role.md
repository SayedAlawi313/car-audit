# Compose Modifier.clickable Without Semantic Role Omitting Control Type

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pass an explicit `role` (such as `Role.Button`, `Role.Tab`, or `Role.Switch`) to `Modifier.clickable(role = ...)` on custom interactive Composables.
- **Source Context:** Jetpack Compose UI Semantics `Modifier.clickable` and `Role` (all Android API levels).
- **Evidence:** Omitting `role` on `Modifier.clickable` prevents TalkBack and accessibility services from announcing the control type to users.
