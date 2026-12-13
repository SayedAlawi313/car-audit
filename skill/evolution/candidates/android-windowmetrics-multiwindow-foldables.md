# Deprecated Display.getMetrics Miscalculation in Multi-Window and Foldables

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Deprecated Display.getMetrics Miscalculation in Multi-Window and Foldables]**: Using deprecated `Display.getMetrics()` or `Display.getRealMetrics()` returns the physical screen dimensions rather than the app's actual window bounds, causing layout clipping and miscalculations in split-screen, freeform, and foldable modes -> Use `WindowMetricsCalculator.getOrCreate().computeCurrentWindowMetrics(activity)` from `androidx.window:window` (or `WindowManager.currentWindowMetrics` on API 30+).
- **Source Context:** Generic Android WindowMetrics multi-window runtime audit
- **Evidence:** `Display.getMetrics()` returns physical display size instead of app window bounds in multi-window and foldable modes, causing layout clipping
