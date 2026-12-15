# Candidate: Android 12 Notification Trampoline Block
Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: Launching an Activity from a BroadcastReceiver or Service triggered by a notification action silently fails (Notification Trampoline). Fix: Launch the Activity directly via the notification's PendingIntent.
Source Context: migrating background processes and push notifications to targetSdk 31
Evidence: Verified via Android 12 behavior changes. Starting an activity from a service or receiver acting as a notification action handler drops the intent and logs Indirect notification activity start (trampoline).
