# Candidate: Android 14+ Short Service Timeout Exception

Target: skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Declaring foregroundServiceType="shortService" on Android 14+ (API 34+) and exceeding the 3-minute runtime limit or calling startForeground() again throws ShortForegroundServiceTimeoutException -> Schedule a 3-minute timer to call stopSelf() before expiration, and avoid calling startForeground() again.
Source Context: Generic Android 14 foreground service runtime audit
Evidence: Exceeding 3 minutes in shortService foreground service on API 34+ throws ShortForegroundServiceTimeoutException
