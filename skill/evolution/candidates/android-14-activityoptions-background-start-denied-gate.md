# Candidate: Android 14+ ActivityOptions Background Activity Start Mode Gate

Target: playbooks/technology/software/mobile/android-security-and-runtime-code.md
Rule: Launching a PendingIntent from a background Service or Receiver on Android 14+ (API 34+) without setting ActivityOptions.setPendingIntentBackgroundActivityStartMode(MODE_BACKGROUND_ACTIVITY_START_ALLOWED) throws SecurityException -> Explicitly create ActivityOptions and pass setPendingIntentBackgroundActivityStartMode bundle to send() or startActivity().
Source Context: Generic Android 14 background launch security audit
Evidence: Launching background PendingIntent without background activity start mode on API 34+ throws SecurityException
