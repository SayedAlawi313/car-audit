# SplashScreen setKeepOnScreenCondition Infinite Hang
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[SplashScreen setKeepOnScreenCondition Infinite Hang]**: Passing a `KeepOnScreenCondition` to `SplashScreen.setKeepOnScreenCondition()` that depends on an un-timed network call or a state flag that is never reset on error keeps the splash screen frozen indefinitely -> Gate `setKeepOnScreenCondition()` on a fast local initialization state with a bounded timeout, and ensure error/fallback paths flip the condition to `false`.
- **Source Context:** Generic Android SplashScreen API startup audit
- **Evidence:** App hangs on the splash screen when `setKeepOnScreenCondition { isLoading }` remains `true` after a failed startup network request.
