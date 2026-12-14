# Splash Screen infinite freeze trap
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Splash Screen infinite freeze trap]**: - **Splash Screen infinite freeze trap**: Holding `SplashScreen.setKeepOnScreenCondition` until an async network/auth call finishes hangs the app forever if an error path never flips the flag; enforce a hard timeout fallback and clear the flag in all `catch` blocks.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
