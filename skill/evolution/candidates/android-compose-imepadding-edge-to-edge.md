# Compose imePadding Silent No-Op Without Edge-to-Edge or adjustResize

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose imePadding Silent No-Op Without Edge-to-Edge or adjustResize]**: Applying `Modifier.imePadding()` in Compose without configuring `enableEdgeToEdge()` (or `WindowCompat.setDecorFitsSystemWindows(window, false)`) and `android:windowSoftInputMode="adjustResize"` causes IME insets to evaluate to zero, making `imePadding()` a silent no-op and leaving bottom inputs or action buttons covered by the soft keyboard -> Call `enableEdgeToEdge()` before `setContent { ... }` in `onCreate()` and set `windowSoftInputMode="adjustResize"` in the manifest.
- **Source Context:** Generic Android Jetpack Compose insets runtime audit
- **Evidence:** `Modifier.imePadding()` evaluates IME insets to zero without `enableEdgeToEdge()` / `setDecorFitsSystemWindows(false)` and `adjustResize`, leaving bottom UI covered by the soft keyboard
