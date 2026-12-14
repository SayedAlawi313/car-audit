# Candidate: Android 14 DataSync Foreground Service Execution Timeout Kill

Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Starting an Android 14+ foreground service with dataSync type triggers a cumulative 6-minute execution limit per 24-hour window, throwing ForegroundServiceTimeoutException if Service.onTimeout is unhandled. Implement Service.onTimeout to call stopSelf gracefully or migrate long tasks to WorkManager.
Source Context: Mobile background synchronization service for offline document queues
Evidence: Android 14 runtime logs showing ForegroundServiceTimeoutException crash when dataSync service exceeds cumulative 6-minute execution budget without calling Service.onTimeout.
