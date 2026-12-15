# Candidate: Android 13+ POST_NOTIFICATIONS Permission Gate for Foreground Services

Target: skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Launching a Foreground Service with notification display on Android 13+ (API 33+) without POST_NOTIFICATIONS runtime permission suppresses notification display and throws SecurityException on API 34+ -> Verify POST_NOTIFICATIONS permission with ContextCompat.checkSelfPermission before launching foreground services on API 33+.
Source Context: Generic Android notification permission runtime audit
Evidence: Foreground service notification display fails or throws SecurityException on API 33+ without runtime permission
