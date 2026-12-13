# Compose Custom Clickable Touch Target Accessibility (48dp minimumInteractiveComponentSize)

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Custom Clickable Touch Target Accessibility (48dp minimumInteractiveComponentSize)]**: Applying `Modifier.clickable()` directly to a small icon or custom `Box` (e.g., `24.dp`) without `Modifier.minimumInteractiveComponentSize()` creates an undersized touch target that fails accessibility audits -> Place `Modifier.minimumInteractiveComponentSize()` before `.clickable()` (and before size-constraining modifiers) to guarantee a 48dp x 48dp touch target while keeping the visual icon compact.
- **Source Context:** Generic Android Jetpack Compose accessibility touch target audit
- **Evidence:** Applying `Modifier.clickable()` on small icons without `Modifier.minimumInteractiveComponentSize()` creates undersized (< 48dp) touch targets
