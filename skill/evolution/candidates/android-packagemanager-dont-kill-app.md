# PackageManager.setComponentEnabledSetting Killing App Process Without DONT_KILL_APP

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[PackageManager.setComponentEnabledSetting Killing App Process Without DONT_KILL_APP]**: Calling `packageManager.setComponentEnabledSetting()` with `flags = 0` to toggle a `BroadcastReceiver` or `<activity-alias>` kills the host application process immediately -> Pass `PackageManager.DONT_KILL_APP` as the `flags` argument when toggling non-critical components dynamically to avoid terminating the active user session.
- **Source Context:** Generic Android PackageManager setComponentEnabledSetting runtime audit
- **Evidence:** Calling `setComponentEnabledSetting()` without `PackageManager.DONT_KILL_APP` terminates the host application process immediately
