# Compose RadioButton Accessibility Group & Touch Target via selectableGroup + selectable

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose RadioButton Accessibility Group & Touch Target via selectableGroup + selectable]**: Placing `onClick` directly on `RadioButton` inside a `Row` shrinks the touch target and omits group semantics for TalkBack -> Apply `Modifier.selectableGroup()` on the parent container, `Modifier.selectable(selected, onClick, role = Role.RadioButton)` on the `Row`, and pass `onClick = null` to the inner `RadioButton`.
- **Source Context:** Generic Android Jetpack Compose RadioButton accessibility audit
- **Evidence:** Placing `onClick` on `RadioButton` instead of `Modifier.selectableGroup()` + `Modifier.selectable(..., role = Role.RadioButton)` shrinks touch targets and drops TalkBack group semantics
