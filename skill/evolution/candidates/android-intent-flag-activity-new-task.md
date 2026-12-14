# Intent FLAG_ACTIVITY_NEW_TASK Context
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[FLAG_ACTIVITY_NEW_TASK Context]**: Starting activity from Service/Application context crashes -> Add FLAG_ACTIVITY_NEW_TASK to intent
- **Source Context:** Generic Android Intent routing
- **Evidence:** android.util.AndroidRuntimeException: Calling startActivity() from outside of an Activity context requires the FLAG_ACTIVITY_NEW_TASK flag
