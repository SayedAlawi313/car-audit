# Compose Material3 1.3+ Ripple Theme Migration to LocalRippleConfiguration

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Material3 1.3+ Ripple Theme Migration to LocalRippleConfiguration]**: Using deprecated `rememberRipple()` or `LocalRippleTheme` in Material 3 1.3.0+ / Material 1.7.0+ breaks or crashes with `Indication` API mismatches, while `LocalRippleConfiguration` is scoped to per-component subtrees rather than global theme overrides -> Migrate `rememberRipple()` to `ripple()` and use `CompositionLocalProvider(LocalRippleConfiguration provides ...)` (or `null` to disable) for per-subtree ripple customization.
- **Source Context:** Generic Android Jetpack Compose Material3 ripple migration audit
- **Evidence:** Deprecated `rememberRipple()` / `LocalRippleTheme` causes `Indication` API mismatches in Material3 1.3.0+
