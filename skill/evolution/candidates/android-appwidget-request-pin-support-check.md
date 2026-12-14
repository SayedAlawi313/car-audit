# AppWidgetManager requestPinAppWidget Without Support Check
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AppWidgetManager requestPinAppWidget Without Support Check]**: Calling `AppWidgetManager.requestPinAppWidget()` on API 26+ without first checking `isRequestPinAppWidgetSupported()` silently returns `false` on unsupported launchers, leaving users without feedback -> Check `AppWidgetManager.isRequestPinAppWidgetSupported()` before offering pin-widget actions, and provide a `PendingIntent` callback only when supported.
- **Source Context:** Generic Android AppWidget pinning runtime audit
- **Evidence:** `requestPinAppWidget()` returns `false` on launchers that do not support pinned shortcuts/widgets, with no system dialog shown.
