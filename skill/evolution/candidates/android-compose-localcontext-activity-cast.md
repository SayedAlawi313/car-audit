# Compose LocalContext.current Direct Activity Cast ClassCastException

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LocalContext.current Direct Activity Cast ClassCastException]**: Casting `LocalContext.current as Activity` directly throws `ClassCastException` when the context is wrapped in `ContextThemeWrapper` / `ContextWrapper` (e.g., dialogs, themed views, or tests) -> Unwrap `ContextWrapper` recursively via `tailrec fun Context.findActivity(): Activity?` or use `LocalActivity.current` from `androidx.activity:activity-compose` 1.10.0+.
- **Source Context:** Generic Android Jetpack Compose LocalContext runtime audit
- **Evidence:** Direct `LocalContext.current as Activity` cast throws `ClassCastException` when `Context` is wrapped in `ContextThemeWrapper` or `ContextWrapper`
