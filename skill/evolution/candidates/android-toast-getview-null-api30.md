# Toast getView Returns Null on API 30+
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Toast getView Returns Null on API 30+]**: Calling `Toast.makeText(...).getView()` to customize background/text or `Toast.setView()` on Android 11+ (API 30+) returns `null` for text toasts (causing `NullPointerException`) and custom toast views are blocked when the app is in the background -> Use standard `Toast.makeText()` for simple messages or `Snackbar` for custom in-app feedback, and never dereference `toast.view` on API 30+.
- **Source Context:** Generic Android Toast API 30+ compatibility audit
- **Evidence:** `NullPointerException` on `toast.view.findViewById(...)` on Android 11+ where `Toast.getView()` returns `null`.
