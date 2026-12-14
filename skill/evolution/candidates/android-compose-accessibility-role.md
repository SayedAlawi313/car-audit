# Compose Accessibility Role
- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** * **[Compose Semantics]**: Custom clickable elements missing Role.Button -> Screen readers announce them incorrectly; always append semantics { role = Role.Button }.
- **Source Context:** Generic Android Compose accessibility audit
- **Evidence:** ndroidx.compose.ui.semantics.Role.Button enforcement prevents TalkBack from omitting interaction hints.
