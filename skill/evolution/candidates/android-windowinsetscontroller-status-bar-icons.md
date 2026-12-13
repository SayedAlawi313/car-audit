# Edge-to-Edge Status Bar Icon Contrast via WindowInsetsControllerCompat

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Edge-to-Edge Status Bar Icon Contrast via WindowInsetsControllerCompat]**: Using deprecated `View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR` or `window.statusBarColor` under Android 15 (API 35+) edge-to-edge enforcement fails to update status bar icon contrast reliably -> Use `WindowCompat.getInsetsController(window, window.decorView).isAppearanceLightStatusBars = true/false` to control dark vs. light system bar icons across all API levels.
- **Source Context:** Generic Android WindowInsetsControllerCompat edge-to-edge audit
- **Evidence:** Deprecated `SYSTEM_UI_FLAG_LIGHT_STATUS_BAR` / `statusBarColor` fails to update system bar icon contrast under API 35+ edge-to-edge enforcement
