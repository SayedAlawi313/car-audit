# Candidate: APNS Device Token Invalidation Silent Payload Drop

Target: playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
Rule: When dispatching push notifications via APNs, treating invalid device token HTTP 410 responses as retryable network errors causes message queue backup; remove expired tokens immediately upon HTTP 410 feedback.
Source Context: Mobile push notification dispatcher and APNs provider client
Evidence: Notification queue congested after thousands of uninstalled app tokens returned HTTP 410 Gone and triggered infinite retries.
