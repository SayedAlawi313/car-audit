# Service Start Activity FLAG_NEW_TASK Requirement
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Service Start Activity FLAG_NEW_TASK Requirement]**: Starting an Activity from a Service or BroadcastReceiver context without adding Intent.FLAG_ACTIVITY_NEW_TASK throws an AndroidRuntimeException -> Always append FLAG_ACTIVITY_NEW_TASK when the intent originates outside an Activity context.
- **Source Context:** Generic Android runtime and UI audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-3)
